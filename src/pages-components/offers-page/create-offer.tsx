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


const CreateOffer = () => {

    const {
        isCreateModelActive,
        dismissCreate
    } = useOffersStore(state => state, shallow)

    const [tasks, setTasks] = useState<CreateOfferServiceTaskDto[]>([{}])

    const [taskName, setTaskName] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskTimeSec, setTaskTimeSec] = useState<number>()
    const [taskAmount, setTaskAmount] = useState<number>()
    const [subTaskName, setSubTaskName] = useState('')

    const updateTask = (task: CreateOfferServiceTaskDto, indexDto: number) => {
        setTasks([
            ...tasks.map((i, index) => {
                return index == indexDto ? task : i
            })
        ])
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
                            gap={20}
                            padding={60}
                            flexWrap={'nowrap'}
                        >
                            <VStack gap={10}>
                                <MultilineInput
                                    hint={'Новый комментарий'}
                                    // value={comment}
                                    // onUpdateValue={setComment}
                                    height={170}
                                />
                                <VStack horizontalAlign={'flex-end'} width={'100%'}>
                                    <SmallButton
                                        title={'Отправить'}
                                        // onClick={createCommentFunc}
                                    />
                                </VStack>
                            </VStack>

                            {/*{*/}
                            {/*    leadComments.map(i => (*/}
                            {/*        <Comment*/}
                            {/*            text={i.text}*/}
                            {/*            createdAt={i.createdAt}*/}
                            {/*            key={i.id}*/}
                            {/*        />*/}
                            {/*    ))*/}
                            {/*}*/}
                        </VStack>
                    </OverlayScrollbarsComponent>
                </HStack>
            </FullscreenModal>
        </>
    );
};

export default CreateOffer;