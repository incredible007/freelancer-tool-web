import React, {FC, useEffect, useState} from 'react';
import classes from './task-item.module.css'
import {TaskModel} from "@/data/models/task.model";
import {motion, AnimatePresence, useDragControls} from 'framer-motion'
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import {SubtaskModel} from "@/data/models/subtask.model";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import AppendInput from "@/components/inputs/append-input/append-input";
import {prettyDateTime} from "@/utils/date-formatter";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import { Reorder } from 'framer-motion'
import {useSearchDebounce} from "@trcitw/stardev-uikit-lib";

interface TaskItemProps {
    task: TaskModel
    initExpanded?: boolean
    onPreviewClicked?: () => void
    onUpdateSubtask?: (dto: UpdateSubtaskDto) => void
    onCreateSubtask?: (dto: CreateSubtaskDto) => void
    onUpdateSubtasksOrder?: (dto: UpdateSubtaskDto[]) => void
}

const TaskItem: FC<TaskItemProps> = ({
                                         task,
                                         initExpanded,
                                         onUpdateSubtask = () => {},
                                         onPreviewClicked,
                                         onCreateSubtask = () => {},
                                         onUpdateSubtasksOrder = () => {}
                                     }) => {

    const [expanded, setExpanded] = useState(false)
    const [subtasks, setSubtask] = useState<SubtaskModel[]>([])

    const subtasksUpdate = useSearchDebounce(subtasks, 400)

    useEffect(() => {
        onUpdateSubtasksOrder(subtasksUpdate)
    }, [subtasksUpdate])

    useEffect(() => {
        setExpanded(initExpanded ?? false)
        const update = (task.subTasks ?? [])
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        setSubtask(update)
    }, [task])

    const onAppendSubTask = (name: string) => {
        const newTask = {
            name: name,
            order: (subtasks.at(subtasks.length - 1)?.order ?? 0) + 1,
            taskId: task.id,
            isDone: false
        }
        setSubtask([
            ...subtasks,
            {
                ...newTask,
                id: (subtasks.at(subtasks.length - 1)?.id ?? 0) + 10,
            }
        ])
        onCreateSubtask(newTask)
    }

    const onDoneUpdateSubtask = (value: boolean, subtask: SubtaskModel) => {
        const update = {
            ...subtask,
            isDone: value
        }
        setSubtask([
            ...subtasks.map(i => i.id === subtask.id ? update : i)
        ])
        onUpdateSubtask({ isDone: value, id: subtask.id })
    }

    const updateReorder = (values: SubtaskModel[]) => {
        const update = values
            .map((i, index) => ({
                ...i,
                order: index + 1
            }))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        setSubtask(update)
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
                                        transition={{duration: 0.4, type: 'spring'}}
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
                            transition={{duration: 0.4, type: 'spring'}}
                            exit={{ height: 0, opacity: 0  }}
                        >
                            <Reorder.Group
                                onReorder={updateReorder}
                                values={subtasks}
                                axis="y"
                                as={'div'}
                            >
                                <VStack
                                    gap={5}
                                >
                                    {
                                        subtasks
                                            .map(i => (
                                                <Reorder.Item
                                                    value={i}
                                                    as={'div'}
                                                    key={i.id}
                                                    id={`${i.id}`}
                                                    initial={{ y: '100%' }}
                                                    animate={{ y: '0%' }}
                                                    transition={{duration: 0.4, type: 'spring'}}
                                                >
                                                    <div
                                                        className={classes.expandWrapper}
                                                        // exit={{ y: '100%'  }}
                                                        // key={i.id}
                                                    >
                                                        <HStack
                                                            verticalAlign={'center'}
                                                            gap={5}
                                                        >
                                                            <MainCheckbox
                                                                selected={i.isDone ?? false}
                                                                onUpdate={val => onDoneUpdateSubtask(val, i)}
                                                            />
                                                            <label
                                                                className={classes.subtaskName}
                                                            >
                                                                { i.name }
                                                            </label>
                                                        </HStack>
                                                    </div>
                                                </Reorder.Item>
                                            ))
                                    }
                                </VStack>
                            </Reorder.Group>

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