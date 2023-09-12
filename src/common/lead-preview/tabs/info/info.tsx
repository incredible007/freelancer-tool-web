import React, {useEffect, useState} from 'react';
import {useLeadPreviewStore} from "@/store/use-lead-preview.store";
import {shallow} from "zustand/shallow";
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import {ContactTypes} from "@/data/enums/contact-types";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import SmallButton from "@/components/buttons/small-button/small-button";
import Comment from "@/components/comment/comment";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {AnimatePresence} from "framer-motion";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import OfferComponent from "@/components/offer-component/offer-component";
import InvoiceItem from "@/components/invoice-item/invoice-item";
import EmptyInvoices from "@/components/empty-invoices/empty-invoices";
import EmptyActivity from "@/components/empty-activity/empty-activity";
import EmptyOffer from "@/components/empty-offers/empty-offer";
import TaskItem from "@/components/task-item/task-item";
import {useOfferPreviewStore} from "@/store/use-offer-preview.store";

const Info = () => {

    const {
        lead,
        leadActivity,
        fetchLeadActivity,
        createComment,
        createSubtask,
        updateSubtask,
        leadTasks,
        updateLead,
        onCreateOffer,
        onCreateInvoice
    } = useLeadPreviewStore(state => state, shallow)
    const {
        showOfferPreview
    } = useOfferPreviewStore(state => state, shallow)

    const [phone, setPhone] = useState<string>()
    const [name, setName] = useState<string>()
    const [secondName, setSecondName] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [telegram, setTelegram] = useState<string>()
    const [comment, setComment] = useState<string>()

    useEffect(() => {
        fetchLeadActivity()

        setPhone(lead?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value)
        setName(lead?.name)
        setSecondName(lead?.secondName)
        setEmail(lead?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value)
        setTelegram(lead?.contacts?.find(i => i.contactType === ContactTypes.TELEGRAM)?.value)
    }, [lead])

    const createCommentFunc = () => {
        const dto: CreateLeadCommentDto = {
            leadId: lead?.id,
            text: comment
        }
        createComment(dto)
    }

    const onUpdatePhone = (value?: string) => {
        if (!lead) return
        setPhone(value)
        updateLead({ id: lead?.id, phone: value })
    }

    const onUpdateName = (value?: string) => {
        if (!lead) return
        setName(value)
        updateLead({ id: lead?.id, name: value })
    }

    const onUpdateSecondName = (value?: string) => {
        if (!lead) return
        setSecondName(value)
        updateLead({ id: lead?.id, clientSecondName: value })
    }

    const onUpdateEmail = (value?: string) => {
        if (!lead) return
        setEmail(value)
        updateLead({ id: lead?.id, email: value })
    }

    const onUpdateTelegram = (value?: string) => {
        if (!lead) return
        setTelegram(value)
        updateLead({ id: lead?.id, telegram: value })
    }

    return (
        <>
            <HStack
                width={'100%'}
                flexWrap={'nowrap'}
                gap={40}
            >
                <VStack
                    width={'50%'}
                    gap={40}
                >
                    <VStack
                        gap={20}
                    >
                        <PhoneInput
                            isEditable={true}
                            value={phone}
                            onUpdateValue={onUpdatePhone}
                        />
                        <TextInput
                            isEditable={true}
                            hint={'Название лида'}
                            value={name}
                            onUpdateValue={onUpdateName}
                        />
                        <TextInput
                            isEditable={true}
                            hint={'Фамилия клиента'}
                            value={secondName}
                            onUpdateValue={onUpdateSecondName}
                        />
                        <TextInput
                            isEditable={true}
                            hint={'Почта'}
                            value={email}
                            onUpdateValue={onUpdateEmail}
                        />
                        <TextInput
                            isEditable={true}
                            hint={'Телеграм'}
                            value={telegram}
                            onUpdateValue={onUpdateTelegram}
                        />
                    </VStack>


                    <VStack
                        gap={20}
                        width={'100%'}
                    >
                        <HStack horizontalAlign={'space-between'} verticalAlign={'center'}>
                            <label>
                                Предложения
                            </label>
                            <IconButton
                                type={IconButtonType.CREATE}
                                onClick={onCreateOffer}
                            />
                        </HStack>

                        {
                            (lead?.offers && lead?.offers?.length !== 0) ?
                                lead?.offers?.map(i => (
                                    <OfferComponent
                                        offer={i}
                                        onClick={() => showOfferPreview(i)}
                                    />
                                ))
                                :
                                <EmptyOffer
                                    onClick={onCreateOffer}
                                />
                        }
                    </VStack>

                    <VStack
                        gap={20}
                        width={'100%'}
                    >
                        <HStack horizontalAlign={'space-between'} verticalAlign={'center'}>
                            <label>
                                Счета
                            </label>
                            <IconButton
                                type={IconButtonType.CREATE}
                                onClick={onCreateInvoice}
                            />
                        </HStack>


                        {
                            (lead?.invoices && lead?.invoices?.length !== 0) ?
                                lead?.invoices?.map(i => (
                                    <InvoiceItem
                                        invoice={i}
                                    />
                                ))
                                :
                                <EmptyInvoices
                                    onClick={onCreateInvoice}
                                />
                        }
                    </VStack>


                </VStack>

                <VStack
                    width={'50%'}
                    gap={10}
                >
                    {
                        leadTasks.length > 0 &&
                        <AnimatePresence>
                            <VStack
                                width={'100%'}
                                gap={10}
                            >
                                {
                                    leadTasks.map(i => (
                                        <TaskItem
                                            task={i}
                                            key={i.id}
                                            onCreateSubtask={createSubtask}
                                            onUpdateSubtask={updateSubtask}
                                        />
                                    ))
                                }
                            </VStack>
                        </AnimatePresence>
                    }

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

                    <AnimatePresence>
                        {
                            leadActivity.length > 0 ?
                                leadActivity.map(i => (
                                    <Comment
                                        text={i.commentText}
                                        createdAt={i.createdAt}
                                        key={i.id}
                                    />
                                ))
                                :
                                <EmptyActivity/>
                        }
                    </AnimatePresence>
                </VStack>
            </HStack>
        </>
    );
};

export default Info;