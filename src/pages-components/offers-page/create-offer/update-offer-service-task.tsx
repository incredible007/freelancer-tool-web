import React, {FC, useEffect, useState} from 'react';
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import classes from '../offers-page.module.css'
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import TextInput from "@/components/inputs/text-input/text-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import VStack from "@/components/layouts/vstack/v-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import AppendInput from "@/components/inputs/append-input/append-input";
import MainButton from "@/components/buttons/main-button/main-button";
import {CreateOfferServiceSubtaskDto} from "@/data/dto/offer/create-offer-service-subtask.dto";

interface UpdateOfferServiceTaskProps {
    isActive: boolean
    task?: CreateOfferServiceTaskDto
    onUpdate: (task: CreateOfferServiceTaskDto) => void
    onDismiss: () => void
}

const UpdateOfferServiceTask: FC<UpdateOfferServiceTaskProps> = ({ task, onUpdate, onDismiss, isActive }) => {

    const [taskName, setTaskName] = useState<string>()
    const [taskDescription, setTaskDescription] = useState<string>()
    const [taskTime, setTaskTime] = useState<number>(1)
    const [taskAmount, setTaskAmount] = useState<number>(2100)

    const [subTaskName, setSubTaskName] = useState('')

    const [subTasks, setSubtasks] = useState<CreateOfferServiceSubtaskDto[]>([])

    useEffect(() => {
        setTaskName(task?.name ?? '')
        setTaskDescription(task?.description ?? '')
        setTaskTime((task?.timeAmountSec ?? 1) / 3600)
        setTaskAmount(task?.price ?? 2100)
        setSubtasks(task?.offerServiceSubtasks ?? [])
    }, [task])

    const onUpdateTask = () => {
        const dto: CreateOfferServiceTaskDto = {
            name: taskName,
            description: taskDescription,
            timeAmountSec: taskTime * 3600,
            price: taskAmount,
            offerServiceSubtasks: subTasks
        }
        onUpdate(dto)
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
        setSubtasks([...subTasks, { name: val }])
    }

    const destroySubtask = (taskIndex: number) => {
        setSubtasks([
            ...subTasks.filter((i, index) => index !== taskIndex)
        ])
    }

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
                            Изменение задачи
                        </label>

                        <VStack gap={20}>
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
                            onClick={onUpdateTask}
                            title={'Сохранить'}
                        />
                    </VStack>
                </OverlayScrollbarsComponent>

            </FullscreenModal>
        </>
    );
};

export default UpdateOfferServiceTask;