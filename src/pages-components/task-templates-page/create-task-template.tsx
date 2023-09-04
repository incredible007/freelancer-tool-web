import React, {useState} from 'react';
import {useTaskTemplatesStore} from "@/store/use-tasks-templates.store";
import {shallow} from "zustand/shallow";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./task-templates-page.module.css";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import AppendInput from "@/components/inputs/append-input/append-input";
import MainButton from "@/components/buttons/main-button/main-button";
import {CreateTaskTemplateDto} from "@/data/dto/task-template/create-task-template.dto";
import {CreateSubtaskTemplateDto} from "@/data/dto/task-template/create-subtask-template.dto";

const CreateTaskTemplate = () => {

    const {
        isCreateModalActive,
        dismissCreate,
        createTemplate
    } = useTaskTemplatesStore(state => state, shallow)

    const [taskName, setTaskName] = useState<string>()
    const [taskDescription, setTaskDescription] = useState<string>()
    const [taskTime, setTaskTime] = useState<number>()

    const [subTaskName, setSubTaskName] = useState('')

    const [subTasks, setSubtasks] = useState<CreateSubtaskTemplateDto[]>([])

    const onCreateTask = () => {
        const dto: CreateTaskTemplateDto = {
            name: taskName,
            description: taskDescription,
            timePlanSec: (taskTime ?? 0) * 3600,
            subtaskTemplates: subTasks
        }
        createTemplate(dto)
    }

    const appendSubtask = (val: string) => {
        setSubtasks([...subTasks, { name: val }])
    }

    const destroySubtask = (taskIndex: number) => {
        setSubtasks([
            ...subTasks.filter((i, index) => index !== taskIndex)
        ])
    }

    return (
        <FullscreenModal
            isActive={isCreateModalActive}
            onDismiss={dismissCreate}
        >
            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    width={700}
                    minHeight={600}
                    maxHeight={'90vh'}
                    gap={60}
                    padding={60}
                    flexWrap={'nowrap'}
                >
                    <label
                        className={classes.createTitle}
                    >
                        Создание шаблона задачи
                    </label>

                    <VStack
                        gap={20}
                    >

                        <TextInput
                            hint={'Название задачи'}
                            value={taskName}
                            onUpdateValue={setTaskName}
                        />

                        <MultilineInput
                            hint={'Описание задачи'}
                            value={taskDescription}
                            onUpdateValue={setTaskDescription}
                            height={200}
                        />

                        <NumberInput
                            hint={'Количество трудочасов'}
                            value={taskTime}
                            onUpdate={setTaskTime}
                        />

                        <div
                            className={classes.taskWrapper}
                        >
                            <VStack
                                gap={15}
                                width={'100%'}
                            >
                                {
                                    subTasks.length === 0 ?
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
                                                subTasks.map((i, index) => (
                                                    <HStack
                                                        gap={5}
                                                        flexWrap={'nowrap'}
                                                        verticalAlign={'center'}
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
                                    value={subTaskName}
                                    onAppend={appendSubtask}
                                />

                            </VStack>
                        </div>
                    </VStack>

                    <MainButton
                        onClick={onCreateTask}
                        title={'Создать шаблон задачи'}
                    />
                </VStack>
            </OverlayScrollbarsComponent>

        </FullscreenModal>
    );
};

export default CreateTaskTemplate;