import React, {FC, useEffect, useState} from 'react'
import classes from './UpdateOfferItemModal.module.css'
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";
import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";
import {CreateOfferSubItemDto} from "@/data/dto/offer/create-offer-sub-item.dto";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TaskTemplateAppendSelect from "@/common/task-template-append-select/task-template-append-select";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import AppendInput from "@/components/inputs/append-input/append-input";
import MainButton from "@/components/buttons/main-button/main-button";
import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";
import {makeId} from "@/utils/make-id";

interface UpdateOfferItemModalProps {
    isActive: boolean
    initialDto?: UpdateOfferItemDto
    onUpdate: (task: UpdateOfferItemDto) => void
    onDismiss: () => void
}

const UpdateOfferItemModal: FC<UpdateOfferItemModalProps> = ({
                                                                 isActive,
                                                                 onUpdate,
                                                                 onDismiss,
                                                                 initialDto
                                                             }) => {

    const [taskName, setTaskName] = useState<string>()
    const [taskDescription, setTaskDescription] = useState<string>()
    const [taskTime, setTaskTime] = useState<number>(1)
    const [taskAmount, setTaskAmount] = useState<number>(2100)
    const [subTasks, setSubtasks] = useState<UpdateOfferSubItemDto[]>([])

    const [subTaskName, setSubTaskName] = useState('')

    const onUpdateTask = () => {
        if (!initialDto?.id) return
        const dto: UpdateOfferItemDto = {
            id: initialDto.id,
            name: taskName,
            description: taskDescription,
            timeAmountSec: taskTime * 3600,
            price: taskAmount,
            subItems: subTasks
        }
        onUpdate(dto)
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
        // todo: - replace generated id
        setSubtasks([
            ...subTasks, { id: 4444, name: val }
        ])
    }

    const destroySubtask = (taskIndex: number) => {
        setSubtasks([
            ...subTasks.filter((i, index) => index !== taskIndex)
        ])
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
                        Обновление позиции для предложения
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
                        title={'Сохранить изменения'}
                    />

                </VStack>
            </OverlayScrollbarsComponent>

        </FullscreenModal>
    )
}

export default UpdateOfferItemModal