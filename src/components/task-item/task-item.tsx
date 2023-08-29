import React, {FC, useEffect, useState} from 'react';
import classes from './task-item.module.css'
import {TaskModel} from "@/data/models/task.model";
import { motion, AnimatePresence } from 'framer-motion'
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import {SubtaskModel} from "@/data/models/subtask.model";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import AppendInput from "@/components/inputs/append-input/append-input";
import {prettyDateTime} from "@/utils/date-formatter";

interface TaskItemProps {
    task: TaskModel
    initExpanded?: boolean
    onPreviewClicked?: () => void
    onSubtaskDone?: (subtask: SubtaskModel) => void
}

const TaskItem: FC<TaskItemProps> = ({ task, initExpanded, onSubtaskDone, onPreviewClicked }) => {

    const [expanded, setExpanded] = useState(false)
    const [subtasks, setSubtask] = useState<SubtaskModel[]>([])

    useEffect(() => {
        setExpanded(initExpanded ?? false)
        setSubtask(task.subTasks ?? [])
    }, [])

    const onAppendSubTask = (name: string) => {
        console.log(2222)
        setSubtask([
            ...subtasks,
            {
                id: (subtasks.at(subtasks.length - 1)?.id ?? 0) + 1,
                name: name,
                isDone: false
            }
        ])
    }

    return (
        <>
            <div
                className={classes.wrapper}
                onClick={onPreviewClicked}
            >
                <HStack
                    width={'100%'}
                    horizontalAlign={'space-between'}
                    verticalAlign={'center'}
                >
                    <VStack>
                        <label className={classes.name}>
                            { task.name }
                        </label>
                        {
                            <AnimatePresence>
                                {
                                    expanded &&
                                    <motion.label
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        transition={{duration: 0.4, type: 'tween'}}
                                        exit={{ height: 0, opacity: 0 }}
                                        className={classes.caption}
                                    >
                                        { task.description }
                                    </motion.label>
                                }
                            </AnimatePresence>
                        }
                    </VStack>
                    <img
                        src={expanded ? '/icons/arrow_up_icon.svg' : '/icons/arrow_down_icon.svg'}
                        onClick={() => setExpanded(!expanded)}
                        className={classes.expandButton}
                    />
                </HStack>

                <AnimatePresence>
                    {
                        expanded &&
                        <motion.div
                            className={classes.expandWrapper}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            transition={{duration: 0.4, type: 'tween'}}
                            exit={{ height: 0, opacity: 0  }}
                        >
                            <VStack
                                gap={5}
                            >
                                {
                                    subtasks.map(i => (
                                        <motion.div
                                            className={classes.expandWrapper}
                                            initial={{ y: '100%' }}
                                            animate={{ y: '0%' }}
                                            transition={{duration: 0.4, type: 'spring'}}
                                            // exit={{ y: '100%'  }}
                                        >
                                            <HStack
                                                verticalAlign={'center'}
                                                gap={5}
                                                key={i.id}
                                            >
                                                <MainCheckbox
                                                    selected={i.isDone ?? false}
                                                    onUpdate={() => {}}
                                                />
                                                <label className={classes.subtaskName}>
                                                    { i.name }
                                                </label>
                                            </HStack>
                                        </motion.div>
                                    ))
                                }
                            </VStack>

                            <AppendInput
                                onAppend={onAppendSubTask}
                            />

                            <VStack
                                gap={5}
                            >
                                <label className={classes.caption}>
                                    Создано { prettyDateTime(task.createdAt) }
                                </label>
                                <label className={classes.caption}>
                                    Дедлайн { prettyDateTime(task.deadline) }
                                </label>
                            </VStack>
                        </motion.div>
                    }
                </AnimatePresence>
            </div>
        </>
    );
};

export default TaskItem;