import React, {useEffect, useState} from 'react';
import {shallow} from "zustand/shallow";
import {ContactTypes} from "@/data/enums/contact-types";
import {useClientsStore} from "@/store/use-clients.store";
import {CreateClientCommentDto} from "@/data/dto/clients/create-client-comment.dto";
import {UpdateClientDto} from "@/data/dto/clients/update-client.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import HStack from "@/components/layouts/hstack/h-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./clients-page.module.css";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import SmallButton from "@/components/buttons/small-button/small-button";
import Comment from "@/components/comment/comment";

const ClientPreview = () => {

    const {
        previewClientModel,
        isPreviewModalActive,
        dismissPreview,
        clientComments,
        createComment,
        fetchClientComments,
        updateClient
    } = useClientsStore(state => state, shallow)

    const [phone, setPhone] = useState<string>()
    const [name, setName] = useState<string>()
    const [secondName, setSecondName] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [telegram, setTelegram] = useState<string>()
    const [comment, setComment] = useState<string>()

    useEffect(() => {
        fetchClientComments()

        setPhone(previewClientModel?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value)
        setName(previewClientModel?.name)
        setSecondName(previewClientModel?.secondName)
        setEmail(previewClientModel?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value)
        // setTelegram()
    }, [previewClientModel])

    const createCommentFunc = () => {
        const dto: CreateClientCommentDto = {
            clientId: previewClientModel?.id,
            commentText: comment
        }
        createComment(dto)
    }

    const onDismissPreview = () => {
        const initPhone = previewClientModel?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value
        const initEmail = previewClientModel?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value
        const condition = initPhone !== phone || initEmail !== email || previewClientModel?.name !== name || previewClientModel?.secondName !== secondName
        if (condition) {
            const id = previewClientModel?.id
            if (!id) return
            const dto: UpdateClientDto = {
                id: id,
                phone: phone,
                clientName: name,
                clientSecondName: secondName,
                email: email,
                telegram: telegram
            }
            updateClient(dto)
        } else {
            dismissPreview()
        }
    }

    return (
        <FullscreenModal
            isActive={isPreviewModalActive}
            onDismiss={onDismissPreview}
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
                        <VStack
                            flexWrap={'nowrap'}
                            gap={5}
                            width={'100%'}
                            horizontalAlign={'flex-start'}
                        >
                            <label className={classes.secondTitle}>
                                { `ID ${previewClientModel?.id}` }
                            </label>
                            <label className={classes.createTitle}>
                                { `${previewClientModel?.name}` }
                            </label>
                        </VStack>

                        <VStack gap={20}>
                            <PhoneInput
                                value={phone}
                                onUpdateValue={setPhone}
                            />
                            <TextInput
                                hint={'Название лида'}
                                value={name}
                                onUpdateValue={setName}
                            />
                            <TextInput
                                hint={'Фамилия клиента'}
                                value={secondName}
                                onUpdateValue={setSecondName}
                            />
                            <TextInput
                                hint={'Почта'}
                                value={email}
                                onUpdateValue={setEmail}
                            />
                            <TextInput
                                hint={'Телеграм'}
                                value={telegram}
                                onUpdateValue={setTelegram}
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
                                value={comment}
                                onUpdateValue={setComment}
                                height={170}
                            />
                            <VStack horizontalAlign={'flex-end'} width={'100%'}>
                                <SmallButton
                                    title={'Отправить'}
                                    onClick={createCommentFunc}
                                />
                            </VStack>
                        </VStack>

                        {
                            clientComments.map(i => (
                                <Comment
                                    text={i.text}
                                    createdAt={i.createdAt}
                                    key={i.id}
                                />
                            ))
                        }
                    </VStack>
                </OverlayScrollbarsComponent>
            </HStack>
        </FullscreenModal>
    );
};

export default ClientPreview;