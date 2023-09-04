import React, {FC, useState} from 'react';
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import {CreateOfferServiceSubtaskDto} from "@/data/dto/offer/create-offer-service-subtask.dto";
import classes from './offers-page.module.css'
import AppendInput from "@/components/inputs/append-input/append-input";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import MainButton from "@/components/buttons/main-button/main-button";

interface CreateOfferServiceTaskProps {
    isActive: boolean
    onCreate: (task: CreateOfferServiceTaskDto) => void
    onDismiss: () => void
}

const CreateOfferServiceTask: FC<CreateOfferServiceTaskProps> = ({ isActive, onCreate, onDismiss }) => {

    const [taskName, setTaskName] = useState<string>()
    const [taskDescription, setTaskDescription] = useState<string>()
    const [taskTime, setTaskTime] = useState<number>(1)
    const [taskAmount, setTaskAmount] = useState<number>(2100)

    const [subTaskName, setSubTaskName] = useState('')

    const [subTasks, setSubtasks] = useState<CreateOfferServiceSubtaskDto[]>([])

    const onCreateTask = () => {
        const dto: CreateOfferServiceTaskDto = {
            name: taskName,
            description: taskDescription,
            timeAmountSec: taskTime * 3600,
            price: taskAmount,
            offerServiceSubtasks: subTasks
        }
        onCreate(dto)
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
                            Создание задачи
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
                            onClick={onCreateTask}
                            title={'Добавить задачу'}
                        />
                    </VStack>
                </OverlayScrollbarsComponent>

            </FullscreenModal>
        </>
    );
};

export default CreateOfferServiceTask;