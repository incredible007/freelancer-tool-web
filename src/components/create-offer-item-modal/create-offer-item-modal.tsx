import React, {FC, useEffect, useState} from 'react';
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";
import {CreateOfferSubItemDto} from "@/data/dto/offer/create-offer-sub-item.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./create-offer-item-modal.module.css";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import AppendInput from "@/components/inputs/append-input/append-input";
import MainButton from "@/components/buttons/main-button/main-button";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import TaskTemplateAppendSelect from "@/common/task-template-append-select/task-template-append-select";

interface CreateOfferItemModalProps {
    isActive: boolean
    initialDto?: CreateOfferItemDto
    onCreate: (task: CreateOfferItemDto) => void
    onDismiss: () => void
}

const CreateOfferItemModal: FC<CreateOfferItemModalProps> = ({
                                                                 isActive,
                                                                 onCreate,
                                                                 onDismiss,
                                                                 initialDto
                                                             }) => {

    const [taskName, setTaskName] = useState<string>()
    const [taskDescription, setTaskDescription] = useState<string>()
    const [taskTime, setTaskTime] = useState<number>(1)
    const [taskAmount, setTaskAmount] = useState<number>(2100)
    const [subTasks, setSubtasks] = useState<CreateOfferSubItemDto[]>([])

    const [subTaskName, setSubTaskName] = useState('')

    const onCreateTask = () => {
        const dto: CreateOfferItemDto = {
            name: taskName,
            description: taskDescription,
            timeAmountSec: taskTime * 3600,
            price: taskAmount,
            subItems: subTasks
        }
        onCreate(dto)
        onDismiss()
    }

    const onUpdateTimeAmount = (val?: number) => {
        if (!val) return
        const sec = val * 3600
        const rate = 2100 / 3600
        const res = Math.round(sec * rate * 100) / 100
        setTaskTime(val)
        setTaskAmount(res)
    }

    const appendSubtask = (val: string) => {
        setSubtasks([
            ...subTasks, { name: val }
        ])
    }

    const destroySubtask = (taskIndex: number) => {
        setSubtasks([
            ...subTasks.filter((i, index) => index !== taskIndex)
        ])
    }

    const setTemplateTask = (template: TaskTemplateModel) => {
        const sec = template.timePlanSec ?? 0
        const rate = 2100 / 3600
        const taskAmount = Math.round(sec * rate * 100) / 100
        const tasks = template.subtaskTemplates?.map(i => ({
            name: i.name
        }))

        setTaskName(template.name)
        setTaskDescription(template.description)
        setTaskTime(sec / 3600)
        setTaskAmount(taskAmount)
        setSubtasks(tasks)
    }

    useEffect(() => {
        const sec = initialDto?.timeAmountSec ?? 0
        const rate = 2100 / 3600
        const taskAmount = Math.round(sec * rate * 100) / 100

        setTaskName(initialDto?.name)
        setTaskDescription(initialDto?.description)
        setTaskTime(sec / 3600)
        setTaskAmount(taskAmount)
        setSubtasks(initialDto?.subItems ?? [])
    }, [initialDto])

    return (
        <>
            <FullscreenModal
                isActive={isActive}
                onDismiss={onDismiss}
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
                            Добавление позиции для предложения
                        </label>

                        <VStack gap={20}>

                            <TaskTemplateAppendSelect
                                onAppend={setTemplateTask}
                            />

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
                                onUpdate={onUpdateTimeAmount}
                            />

                            <MoneyInput
                                hint={'Сумма в руб.'}
                                // onUpdateValue={setTaskAmount}
                                value={taskAmount}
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
                            title={'Добавить задачу'}
                        />

                    </VStack>
                </OverlayScrollbarsComponent>

            </FullscreenModal>
        </>
    );
};

export default CreateOfferItemModal;