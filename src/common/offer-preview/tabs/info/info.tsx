import React, {useEffect, useState} from 'react';
import {shallow} from "zustand/shallow";
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";
import {LeadModel} from "@/data/models/lead/lead.model";
import {ClientModel} from "@/data/models/client.model";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import {AnimatePresence, Reorder} from "framer-motion";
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
import OfferItem from "@/components/offer-item/offer-item";
import {ContextItemDto, ContextMultiSelect, ProgressBar} from "@trcitw/stardev-uikit-lib";
import {useBaseStore} from "@/store/use-base.store";
import {StageTypes} from "@/data/enums/stage-types";
import calcStageProgress from "@/hooks/calc-stage-progress";
import useUpdateOrder from "@/hooks/use-update-order";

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
        onCreateOfferItem,
        onDestroyOfferItem,
        updateTaskOrder,
        updateSubtasksOrder,
        updateOfferItemsOrder,
        updateOfferSubItemsOrder,
        onUpdateOfferItem
    } = useOfferPreviewStore(state => state, shallow)

    const {
        stages
    } = useBaseStore(state => state, shallow)

    const {
        orderedValues,
        onReorder
    } = useUpdateOrder(offerTasks, updateTaskOrder)

    const {
        orderedValues: orderedOfferItems,
        onReorder: onReorderOfferItems
    } = useUpdateOrder(offer?.items ?? [], updateOfferItemsOrder)

    const [taskExpanded, setTaskExpanded] = useState(false)

    const contextDtoStages = stages
        .filter(i => i.stageType === StageTypes.OFFER)
        .map<ContextItemDto>(i => ({ id: i.id, text: i.name, order: i.order }))
    const [currLeadStage, setLeadStage] = useState<ContextItemDto>()
    const progress = calcStageProgress(stages, StageTypes.OFFER, offer?.stageId)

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

        const timeSecs = offer?.items
            ?.map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0) ?? 0

        setName(offer?.name)
        setAmount(timeSecs / 3600 * 2100)
        setTimeEstimation(timeSecs / 3600)
        setClient(offer?.client)
        setLead(offer?.lead)
        setDeadline(offer?.specialExpiredAt)
        setClarification(offer?.clarification)
        if (offer?.stage) {
            const dtoStage: ContextItemDto = {
                id: offer.stage.id,
                text: offer.stage.name,
                type: `${offer.stage.id}`
            }
            setLeadStage(dtoStage)
        }
    }, [offer])

    const createCommentFunc = () => {
        const dto: CreateOfferCommentDto = {
            offerId: offer?.id,
            commentText: comment
        }
        createComment(dto)
    }

    const onUpdateName = (value?: string) => {
        if (!offer) return
        setName(value)
        updateOffer({ id: offer.id, name: value })
    }

    const onUpdateAmount = (value?: number) => {
        if (!offer) return
        setAmount(value)
        updateOffer({ id: offer.id, totalPrice: value })
    }

    const onUpdateTimeEstimation = (value?: number) => {
        if (!offer) return
        setTimeEstimation(value)
    }

    const onUpdateClient = (value?: ClientModel) => {
        if (!offer) return
        setClient(value)
        updateOffer({ id: offer.id, clientId: value?.id })
    }

    const onUpdateLead = (value?: LeadModel) => {
        if (!offer) return
        setLead(value)
        updateOffer({ id: offer.id, leadId: value?.id })
    }

    const onUpdateDeadline = (value?: Date) => {
        if (!offer) return
        setDeadline(value)
        updateOffer({ id: offer.id, specialExpiredAt: value })
    }

    const onUpdateClarification = (value?: string) => {
        if (!offer) return
        setClarification(value)
        updateOffer({ id: offer.id, clarification: value })
    }

    const onUpdateStageSelection = (selection: ContextItemDto[]) => {
        const selectedStage = selection.at(0)
        if (offer === undefined || selectedStage === undefined || isNaN(Number(selectedStage.id))) return
        updateOffer({ id: offer.id, stageId: Number(selectedStage.id) })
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
                            onUpdateValue={onUpdateName}
                        />

                        <NumberInput
                            value={amount}
                            onUpdate={onUpdateAmount}
                            isEditable={true}
                            hint={'Сумма предложения'}
                        />

                        <NumberInput
                            value={timeEstimation}
                            onUpdate={onUpdateTimeEstimation}
                            isEditable={true}
                            hint={'Временные затраты в часах'}
                        />

                        <ClientSelect
                            selected={client}
                            isEditable={true}
                            onUpdate={onUpdateClient}
                        />

                        <LeadSelect
                            selected={lead}
                            isEditable={true}
                            onUpdate={onUpdateLead}
                        />

                        <DateInput
                            value={deadline}
                            onUpdateValue={onUpdateDeadline}
                            hint={'Deadline'}
                        />

                        <MultilineInput
                            value={clarification}
                            onUpdateValue={onUpdateClarification}
                            hint={'Уточнение для клиента'}
                            isEditable={true}
                        />

                        <ContextMultiSelect
                            hint={'Стадия лида'}
                            values={contextDtoStages}
                            sort={'asc'}
                            isSingleSelect={true}
                            isEditable={true}
                            selected={currLeadStage ? [currLeadStage] : []}
                            onUpdateSelected={onUpdateStageSelection}
                        />

                        <ProgressBar
                            progressPercent={progress}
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
                                    onClick={onCreateOfferItem}
                                />
                            </HStack>
                        </HStack>

                        {
                            (orderedOfferItems.length !== 0) ?
                                <Reorder.Group
                                    onReorder={onReorderOfferItems}
                                    values={orderedOfferItems}
                                    style={{display: 'flex', gap: 20, flexWrap: 'nowrap', flexDirection: 'column' }}
                                    axis="y"
                                    as='div'
                                >
                                    {
                                        orderedOfferItems.map(i => (
                                            <Reorder.Item
                                                value={i}
                                                key={i.id}
                                                dragElastic={0.1}
                                                id={`${i.id}`}
                                                as='div'
                                            >
                                                <OfferItem
                                                    title={i.name}
                                                    description={i.description}
                                                    amount={i.price}
                                                    timeEstimationSec={i.timeAmountSec}
                                                    subtasks={i.subItems}
                                                    key={i.id}
                                                    onDestroy={() => onDestroyOfferItem(i)}
                                                    onUpdateSubItemsOrder={updateOfferSubItemsOrder}
                                                    onPreviewClicked={() => onUpdateOfferItem(i)}
                                                />
                                            </Reorder.Item>
                                        ))
                                    }
                                </Reorder.Group>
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
                            <Reorder.Group
                                onReorder={onReorder}
                                values={orderedValues}
                                axis="y"
                                as='div'
                            >
                                <VStack
                                    width={'100%'}
                                    gap={10}
                                >
                                    {
                                        orderedValues
                                            .filter((i, index) => {
                                                if (!taskExpanded) {
                                                    return index < 3
                                                } else {
                                                    return true
                                                }
                                            })
                                            .map(i => (
                                                <Reorder.Item
                                                    dragElastic={0.1}
                                                    value={i}
                                                    id={`${i.id}`}
                                                    key={i.id}
                                                    as='div'
                                                >
                                                    <TaskItem
                                                        task={i}
                                                        onCreateSubtask={createSubtask}
                                                        onUpdateSubtask={updateSubtask}
                                                        onUpdateSubtasksOrder={updateSubtasksOrder}
                                                    />
                                                </Reorder.Item>
                                            ))
                                    }
                                </VStack>
                            </Reorder.Group>
                        </AnimatePresence>
                    }

                    {
                        orderedValues.length > 3 &&
                        <button
                            onClick={() => setTaskExpanded(!taskExpanded)}
                        >
                            Ещё задачи
                        </button>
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