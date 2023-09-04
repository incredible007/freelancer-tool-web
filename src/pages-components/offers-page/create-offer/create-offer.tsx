import React, {useEffect, useState} from 'react';
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import HStack from "@/components/layouts/hstack/h-stack";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import SmallButton from "@/components/buttons/small-button/small-button";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import classes from '../offers-page.module.css'
import UpdateOfferServiceTask from "@/pages-components/offers-page/create-offer/update-offer-service-task";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import CreateOfferServiceTask from "@/pages-components/offers-page/create-offer-service-task";
import ServiceTask from "@/pages-components/offers-page/service-task";
import ClientSelect from "@/common/client-select/client-select";
import LeadSelect from "@/common/lead-select/lead-select";
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead.model";
import MoneyInput from "@/components/inputs/money-input/money-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import MainButton from "@/components/buttons/main-button/main-button";
import TaskTemplateAppendSelect from "@/common/task-template-append-select/task-template-append-select";
import {TaskTemplateModel} from "@/data/models/task-template.model";


const CreateOffer = () => {

    const {
        isCreateModelActive,
        dismissCreate,
        createOffer
    } = useOffersStore(state => state, shallow)

    const [name, setName] = useState<string>()
    const [amount, setAmount] = useState<number>()
    const [timeAmount, setTimeAmount] = useState<number>()
    const [client, setClient] = useState<ClientModel>()
    const [lead, setLead] = useState<LeadModel>()
    const [clarification, setClarification] = useState<string>()

    const [tasks, setTasks] = useState<CreateOfferServiceTaskDto[]>([])
    const [updateTaskModel, setUpdateTaskModel] = useState<CreateOfferServiceTaskDto>()
    const [updateTaskIndex, setUpdateTaskIndex] = useState<number>()
    const [isUpdateTaskActive, setUpdateTaskActive] = useState(false)
    const [isCreateTaskActive, setCreateTaskActive] = useState(false)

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
        setTasks([
            ...tasks, task
        ])
        setCreateTaskActive(false)
    }

    const appendTemplateTask = (template: TaskTemplateModel) => {
        const sec = template.timePlanSec ?? 0
        const rate = 2100 / 3600
        const taskAmount = Math.round(sec * rate * 100) / 100
        const task: CreateOfferServiceTaskDto = {
            name: template.name,
            description: template.description,
            timeAmountSec: template.timePlanSec ?? 0,
            price: taskAmount,
            offerServiceSubtasks: template.subtaskTemplates?.map(i => ({
                name: i.name
            }))
        }
        setTasks([
            ...tasks, task
        ])
    }

    const updateTask = (task: CreateOfferServiceTaskDto) => {
        setTasks([
            ...tasks.map((i, index) => index === updateTaskIndex ? task : i)
        ])
        setUpdateTaskModel(undefined)
        setUpdateTaskIndex(undefined)
        setUpdateTaskActive(false)
    }

    const createOfferFunc = () => {
        const dto: CreateOfferDto = {
            clientId: client?.id,
            leadId: lead?.id,
            clarification: clarification,
            name: name,
            totalPrice: amount,
            offerServiceTasks: tasks
        }
        createOffer(dto)
    }

    return (
        <>
            <FullscreenModal
                isActive={isCreateModelActive}
                onDismiss={dismissCreate}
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
                                    value={clarification}
                                    onUpdateValue={setClarification}
                                    height={200}
                                />

                            </VStack>

                            <MainButton
                                title={'Создать предложение'}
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
                                    onAppend={appendTemplateTask}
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

            <UpdateOfferServiceTask
                isActive={isUpdateTaskActive}
                onDismiss={() => setUpdateTaskActive(false)}
                onUpdate={updateTask}
                task={updateTaskModel}
            />

            <CreateOfferServiceTask
                isActive={isCreateTaskActive}
                onDismiss={() => setCreateTaskActive(false)}
                onCreate={createTask}
            />
        </>
    );
};

export default CreateOffer;