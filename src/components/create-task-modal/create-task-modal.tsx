import React, {FC, useState} from 'react';
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import DateInput from "@/components/inputs/date-input/date-input";
import classes from "./create-task-modal.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import {makeId} from "@/utils/make-id";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import AppendInput from "@/components/inputs/append-input/append-input";
import MainButton from "@/components/buttons/main-button/main-button";

interface CreateTaskModalProps {
    isModalActive?: boolean
    onDismiss?: () => void
    onCreateTask?: (dto: CreateTaskDto) => void
}

const CreateTaskModal: FC<CreateTaskModalProps> = ({
                                                       isModalActive = false,
                                                       onCreateTask = () => {},
                                                       onDismiss = () => {}
}) => {

    const [name, setName] = useState<string>()
    const [description, setDescription] = useState<string>()
    const [deadline, setDeadline] = useState<Date>()
    const [subtasks, setSubtasks] = useState<CreateSubtaskDto[]>([])

    const appendSubtask = (val: string) => {
        setSubtasks([...subtasks, { name: val }])
    }

    const destroySubtask = (taskIndex: number) => {
        setSubtasks([
            ...subtasks.filter((i, index) => index !== taskIndex)
        ])
    }

    const onCreateTaskFunc = () => {
        const dto: CreateTaskDto = {
            name: name,
            description: description,
            deadline: deadline,
            subTasks: subtasks
        }
        onCreateTask(dto)
    }

    return (
        <FullscreenModal
            isActive={isModalActive}
            onDismiss={onDismiss}
        >
            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    padding={40}
                    width={800}
                    maxHeight={'85vh'}
                    gap={20}
                >
                    <label
                        className={classes.title}
                    >
                        Создание задачи
                    </label>

                    <TextInput
                        hint={'name'}
                        value={name}
                        onUpdateValue={setName}
                    />

                    <MultilineInput
                        height={200}
                        hint={'description'}
                        value={description}
                        onUpdateValue={setDescription}
                    />

                    <DateInput
                        hint={'deadline'}
                        value={deadline}
                        onUpdateValue={setDeadline}
                    />

                    <div
                        className={classes.taskWrapper}
                    >
                        <VStack
                            gap={15}
                            width={'100%'}
                        >
                            {
                                subtasks.length === 0 ?
                                    <HStack
                                        horizontalAlign={'flex-start'}
                                        width={'100%'}
                                    >
                                        <label>
                                            { 'Добавьте подзадачи' }
                                        </label>
                                    </HStack>
                                    :
                                    <>
                                        {
                                            subtasks.map((i, index) => (
                                                <HStack
                                                    gap={5}
                                                    flexWrap={'nowrap'}
                                                    verticalAlign={'center'}
                                                    key={makeId()}
                                                >
                                                    <IconButton
                                                        type={IconButtonType.DESTROY}
                                                        onClick={() => destroySubtask(index)}
                                                    />
                                                    <label style={{textAlign: 'start'}}>
                                                        { i.name }
                                                    </label>
                                                </HStack>
                                            ))
                                        }
                                    </>
                            }

                            <AppendInput
                                onAppend={appendSubtask}
                            />

                        </VStack>
                    </div>

                    <MainButton
                        title={'Добавить задачу'}
                        onClick={onCreateTaskFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateTaskModal;