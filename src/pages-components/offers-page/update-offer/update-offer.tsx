import React, {useEffect, useState} from 'react';
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead.model";
import {UpdateOfferDto} from "@/data/dto/offer/update-offer.dto";
import {UpdateOfferServiceTaskDto} from "@/data/dto/offer/update-offer-service-task.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import HStack from "@/components/layouts/hstack/h-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import ClientSelect from "@/common/client-select/client-select";
import LeadSelect from "@/common/lead-select/lead-select";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import MainButton from "@/components/buttons/main-button/main-button";
import classes from "@/pages-components/offers-page/offers-page.module.css";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import ServiceTask from "@/pages-components/offers-page/service-task";
import {OfferServiceTaskModel} from "@/data/models/offer-service-task.model";
import CreateOfferServiceTask from "@/pages-components/offers-page/create-offer-service-task";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import TaskTemplateAppendSelect from "@/common/task-template-append-select/task-template-append-select";

const UpdateOffer = () => {

    const {
        isPreviewModalActive,
        previewOfferModel,
        dismissPreview,
        updateOffer
    } = useOffersStore(state => state, shallow)

    const [name, setName] = useState('')
    const [amount, setAmount] = useState<number>()
    const [timeAmount, setTimeAmount] = useState<number>()
    const [client, setClient] = useState<ClientModel>()
    const [lead, setLead] = useState<LeadModel>()
    const [clarification, setClarification] = useState<string>()

    const [tasks, setTasks] = useState<OfferServiceTaskModel[]>([])
    const [updateTaskModel, setUpdateTaskModel] = useState<OfferServiceTaskModel>()
    const [updateTaskIndex, setUpdateTaskIndex] = useState<number>()
    const [isUpdateTaskActive, setUpdateTaskActive] = useState(false)
    const [isCreateTaskActive, setCreateTaskActive] = useState(false)

    useEffect(() => {
        setName(previewOfferModel?.name ?? '')
        setClient(previewOfferModel?.client)
        setLead(previewOfferModel?.lead)
        setClarification(previewOfferModel?.clarification)
        setTasks(previewOfferModel?.offerServiceTasks ?? [])
    }, [previewOfferModel])

    useEffect(() => {
        const sec = tasks
            .map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0)
        const rate = 2100 / 3600
        const priceTotal = Math.round(sec * rate * 100) / 100
        setAmount(priceTotal)
        const hours = sec / 3600
        const timeTotal = Math.round(hours * 100) / 100
        setTimeAmount(timeTotal)
    }, [tasks])

    const createTask = (task: CreateOfferServiceTaskDto) => {
        OffersRepository.createServiceTask(task, previewOfferModel?.id)
            .then(r => {
                setTasks([
                    ...tasks,
                    r
                ])
            })
        setCreateTaskActive(false)
    }

    const createOfferFunc = () => {
        const id = previewOfferModel?.id
        if (!id) return
        const dto: UpdateOfferDto = {
            id: id,
            clientId: client?.id,
            leadId: lead?.id,
            clarification: clarification,
            name: name,
            totalPrice: amount,
            offerServiceTasks: tasks
        }
        updateOffer(dto)
    }

    return (
        <>
            <FullscreenModal
                isActive={isPreviewModalActive}
                onDismiss={dismissPreview}
            >
                <HStack
                    flexWrap={'nowrap'}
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

                            <VStack gap={20}>

                                <TextInput
                                    hint={'Название предложения'}
                                    value={name}
                                    onUpdateValue={setName}
                                />

                                <MoneyInput
                                    hint={'Сумма предложения'}
                                    value={amount}
                                    // onUpdateValue={setAmount}
                                />

                                <NumberInput
                                    hint={'Временные затраты'}
                                    value={timeAmount}
                                    // onUpdateValue={setAmount}
                                />

                                <ClientSelect
                                    selected={client}
                                    onUpdate={setClient}
                                />

                                <LeadSelect
                                    selected={lead}
                                    onUpdate={setLead}
                                />

                                <MultilineInput
                                    hint={'Уточнение для клиента'}
                                    isEditable={true}
                                    value={clarification}
                                    onUpdateValue={setClarification}
                                    height={200}
                                />

                            </VStack>

                            <MainButton
                                title={'Сохранить изменения'}
                                onClick={createOfferFunc}
                            />

                        </VStack>
                    </OverlayScrollbarsComponent>

                    <OverlayScrollbarsComponent
                        options={ { scrollbars: { autoHide: 'scroll' } } }
                        defer
                    >
                        <VStack
                            width={700}
                            minHeight={600}
                            maxHeight={'90vh'}
                            gap={40}
                            padding={60}
                            flexWrap={'nowrap'}
                        >
                            <HStack
                                width={'100%'}
                                horizontalAlign={'flex-start'}
                                verticalAlign={'center'}
                            >
                                <label className={classes.createTitle}>
                                    Услуги
                                </label>
                            </HStack>

                            <HStack
                                width={'100%'}
                                flexWrap={'nowrap'}
                                verticalAlign={'center'}
                                gap={10}
                            >
                                <TaskTemplateAppendSelect
                                    onAppend={() => {}}
                                />
                                <IconButton
                                    type={IconButtonType.CREATE}
                                    onClick={() => setCreateTaskActive(true)}
                                />
                            </HStack>

                            {
                                tasks.map((t, index) => (
                                    <ServiceTask
                                        task={t}
                                        onEdit={() => {
                                            setUpdateTaskModel(t)
                                            setUpdateTaskIndex(index)
                                            setUpdateTaskActive(true)
                                        }}
                                        onDestroy={() => {
                                            setTasks([
                                                ...tasks.filter(i => i !== t)
                                            ])
                                        }}
                                    />
                                ))
                            }
                        </VStack>
                    </OverlayScrollbarsComponent>
                </HStack>
            </FullscreenModal>

            {/*<UpdateOfferServiceTask*/}
            {/*    isActive={isUpdateTaskActive}*/}
            {/*    onDismiss={() => setUpdateTaskActive(false)}*/}
            {/*    onUpdate={updateTask}*/}
            {/*    task={updateTaskModel}*/}
            {/*/>*/}

            <CreateOfferServiceTask
                isActive={isCreateTaskActive}
                onDismiss={() => setCreateTaskActive(false)}
                onCreate={createTask}
            />
        </>
    );
};

export default UpdateOffer;