import React, {useEffect, useState} from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import HStack from "@/components/layouts/hstack/h-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/leads-page/leads-page.module.css";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import Comment from "@/components/comment/comment";
import SmallButton from "@/components/buttons/small-button/small-button";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {ContactTypes} from "@/data/enums/contact-types";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";

const LeadPreview = () => {

    const {
        previewLeadModel,
        isPreviewModalActive,
        dismissPreview,
        leadComments,
        createComment,
        fetchLeadComments,
        updateLead,
        convertToClient
    } = useLeadsStore(state => state, shallow)

    const [phone, setPhone] = useState<string>()
    const [name, setName] = useState<string>()
    const [secondName, setSecondName] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [telegram, setTelegram] = useState<string>()
    const [comment, setComment] = useState<string>()

    useEffect(() => {
        fetchLeadComments()

        setPhone(previewLeadModel?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value)
        setName(previewLeadModel?.name)
        setSecondName(previewLeadModel?.secondName)
        setEmail(previewLeadModel?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value)
        // setTelegram()
    }, [previewLeadModel])

    const createCommentFunc = () => {
        const dto: CreateLeadCommentDto = {
            leadId: previewLeadModel?.id,
            text: comment
        }
        createComment(dto)
    }

    const onDismissPreview = () => {
        const initPhone = previewLeadModel?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value
        const initEmail = previewLeadModel?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value
        const condition = initPhone !== phone || initEmail !== email || previewLeadModel?.name !== name || previewLeadModel?.secondName !== secondName
        if (condition) {
            const id = previewLeadModel?.id
            if (!id) return
            const dto: UpdateLeadDto = {
                id: id,
                phone: phone,
                name: name,
                clientSecondName: secondName,
                email: email,
                telegram: telegram
            }
            updateLead(dto)
        } else {
            dismissPreview()
        }
    }

    return (
        <>
            <FullscreenModal
                isActive={isPreviewModalActive}
                onDismiss={onDismissPreview}
            >
                <HStack
                    flexWrap={'nowrap'}
                    padding={60}
                    gap={30}
                    minHeight={'90vh'}
                >
                    <OverlayScrollbarsComponent
                        options={ { scrollbars: { autoHide: 'scroll' } } }
                        defer
                    >
                        <VStack
                            width={500}
                            minHeight={600}
                            maxHeight={'90vh'}
                            gap={60}
                            flexWrap={'nowrap'}
                        >
                            <HStack
                                flexWrap={'nowrap'}
                                width={'100%'}
                                horizontalAlign={'space-between'}
                                verticalAlign={'center'}
                            >
                                <VStack
                                    flexWrap={'nowrap'}
                                    gap={5}
                                    width={'100%'}
                                    horizontalAlign={'flex-start'}
                                >
                                    <label className={classes.secondTitle}>
                                        { `ID ${previewLeadModel?.id}` }
                                    </label>
                                    <label className={classes.createTitle}>
                                        { `${previewLeadModel?.name}` }
                                    </label>
                                </VStack>

                                <IconButton
                                    type={IconButtonType.CONVERT}
                                    onClick={convertToClient}
                                />
                            </HStack>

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
                            width={500}
                            minHeight={600}
                            maxHeight={'90vh'}
                            gap={20}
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
                                leadComments.map(i => (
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
        </>
    );
};

export default LeadPreview;