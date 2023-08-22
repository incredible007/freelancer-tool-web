import React, {useState} from 'react';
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
import {CreateOfferServiceTaskDto} from "@/data/dto/create-offer-service-task.dto";
import classes from '../offers-page.module.css'
import UpdateOfferServiceTask from "@/pages-components/offers-page/create-offer/update-offer-service-task";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import CreateOfferServiceTask from "@/pages-components/offers-page/create-offer/create-offer-service-task";
import ServiceTask from "@/pages-components/offers-page/create-offer/service-task";


const CreateOffer = () => {

    const {
        isCreateModelActive,
        dismissCreate
    } = useOffersStore(state => state, shallow)

    const [tasks, setTasks] = useState<CreateOfferServiceTaskDto[]>([])

    const [updateTaskModel, setUpdateTaskModel] = useState<CreateOfferServiceTaskDto>()
    const [updateTaskIndex, setUpdateTaskIndex] = useState<number>()
    const [isUpdateTaskActive, setUpdateTaskActive] = useState(false)

    const [isCreateTaskActive, setCreateTaskActive] = useState(false)

    const createTask = (task: CreateOfferServiceTaskDto) => {
        setTasks([
            ...tasks, task
        ])
        setCreateTaskActive(false)
    }

    const updateTask = (task: CreateOfferServiceTaskDto) => {
        setTasks([
            ...tasks.map((i, index) => index === updateTaskIndex ? task : i)
        ])
        setUpdateTaskModel(undefined)
        setUpdateTaskIndex(undefined)
        setUpdateTaskActive(false)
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
                                <PhoneInput
                                    // value={phone}
                                    // onUpdateValue={setPhone}
                                />
                                <TextInput
                                    hint={'Название лида'}
                                    // value={name}
                                    // onUpdateValue={setName}
                                />
                                <TextInput
                                    hint={'Фамилия клиента'}
                                    // value={secondName}
                                    // onUpdateValue={setSecondName}
                                />
                                <TextInput
                                    hint={'Почта'}
                                    // value={email}
                                    // onUpdateValue={setEmail}
                                />
                                <TextInput
                                    hint={'Телеграм'}
                                    // value={telegram}
                                    // onUpdateValue={setTelegram}
                                />
                            </VStack>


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
                                horizontalAlign={'space-between'}
                                verticalAlign={'center'}
                            >
                                <label className={classes.createTitle}>
                                    Услуги
                                </label>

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