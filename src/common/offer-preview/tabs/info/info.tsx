import React, {useEffect, useState} from 'react';
import {shallow} from "zustand/shallow";
import {useOfferPreviewStore} from "@/store/use-offer-preview.store";
import {LeadModel} from "@/data/models/lead.model";
import {ClientModel} from "@/data/models/client.model";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import {AnimatePresence} from "framer-motion";
import TaskItem from "@/components/task-item/task-item";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import SmallButton from "@/components/buttons/small-button/small-button";
import Comment from "@/components/comment/comment";
import EmptyActivity from "@/components/empty-activity/empty-activity";
import NumberInput from "@/components/inputs/number-input/number-input";
import ClientSelect from "@/common/client-select/client-select";
import LeadSelect from "@/common/lead-select/lead-select";
import DateInput from "@/components/inputs/date-input/date-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import EmptyOffer from "@/components/empty-offers/empty-offer";
import ServiceItem from "@/components/service-item/service-item";
import CreateOfferServiceTaskModal from "@/components/create-offer-service-task-modal/create-offer-service-task-modal";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";

const Info = () => {

    const {
        offer,
        offerActivity,
        fetchOfferActivity,
        createComment,
        createSubtask,
        updateSubtask,
        offerTasks,
        updateOffer,
        onShowCreateServiceTask,
        onDestroyService
    } = useOfferPreviewStore(state => state, shallow)

    const [name, setName] = useState<string>()
    const [amount, setAmount] = useState<number>()
    const [timeEstimation, setTimeEstimation] = useState<number>()
    const [client, setClient] = useState<ClientModel>()
    const [lead, setLead] = useState<LeadModel>()
    const [deadline, setDeadline] = useState<Date>()
    const [clarification, setClarification] = useState<string>()

    const [comment, setComment] = useState<string>()

    useEffect(() => {
        fetchOfferActivity()

        const timeSecs = offer?.offerServiceTasks
            ?.map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0) ?? 0

        setName(offer?.name)
        setAmount(timeSecs / 3600 * 2100)
        setTimeEstimation(timeSecs / 3600)
        setClient(offer?.client)
        setLead(offer?.lead)
        setDeadline(offer?.specialExpiredAt)
        setClarification(offer?.clarification)
    }, [offer])

    const createCommentFunc = () => {
        const dto: CreateOfferCommentDto = {
            offerId: offer?.id,
            text: comment
        }
        createComment(dto)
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

                        <TextInput
                            isEditable={true}
                            hint={'Название предложения'}
                            value={name}
                            onUpdateValue={setName}
                        />

                        <NumberInput
                            value={amount}
                            onUpdate={setAmount}
                            isEditable={true}
                            hint={'Сумма предложения'}
                        />

                        <NumberInput
                            value={timeEstimation}
                            onUpdate={setTimeEstimation}
                            isEditable={true}
                            hint={'Временные затраты в часах'}
                        />

                        <ClientSelect
                            selected={client}
                            isEditable={true}
                            onUpdate={setClient}
                        />

                        <LeadSelect
                            selected={lead}
                            isEditable={true}
                            onUpdate={setLead}
                        />

                        <DateInput
                            value={deadline}
                            onUpdateValue={setDeadline}
                            hint={'Deadline'}
                        />

                        <MultilineInput
                            value={clarification}
                            onUpdateValue={setClarification}
                            hint={'clarification'}
                            isEditable={true}
                        />

                    </VStack>


                    <VStack
                        gap={20}
                        width={'100%'}
                    >
                        <HStack
                            horizontalAlign={'space-between'}
                            verticalAlign={'center'}
                        >
                            <label>
                                Услуги предложения
                            </label>
                            <HStack
                                gap={10}
                            >
                                <IconButton
                                    type={IconButtonType.REFRESH}
                                />
                                <IconButton
                                    type={IconButtonType.CREATE}
                                    onClick={onShowCreateServiceTask}
                                />
                            </HStack>
                        </HStack>

                        {
                            (offer?.offerServiceTasks && offer?.offerServiceTasks?.length !== 0) ?
                                offer?.offerServiceTasks?.map(i => (
                                    <ServiceItem
                                        title={i.name}
                                        description={i.description}
                                        amount={i.price}
                                        timeEstimationSec={i.timeAmountSec}
                                        subtasks={i.offerServiceSubtasks?.map(s => s.name ?? '')}
                                        key={i.id}
                                        onDestroy={() => onDestroyService(i)}
                                    />
                                ))
                                :
                                <EmptyOffer/>
                        }
                    </VStack>


                </VStack>

                <VStack
                    width={'50%'}
                    gap={10}
                >
                    {
                        offerTasks.length > 0 &&
                        <AnimatePresence>
                            <VStack
                                width={'100%'}
                                gap={10}
                            >
                                {
                                    offerTasks.map(i => (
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
                            offerActivity.length > 0 ?
                                offerActivity.map(i => (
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