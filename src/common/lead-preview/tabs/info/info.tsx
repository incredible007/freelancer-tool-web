import React, {useEffect, useMemo, useState} from 'react';
import {useLeadPreviewStore} from "@/store/lead-preview/use-lead-preview.store";
import {shallow} from "zustand/shallow";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import SmallButton from "@/components/buttons/small-button/small-button";
import Comment from "@/components/comment/comment";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {AnimatePresence, Reorder} from "framer-motion";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import OfferComponent from "@/components/offer-component/offer-component";
import InvoiceItem from "@/components/invoice-item/invoice-item";
import EmptyInvoices from "@/components/empty-invoices/empty-invoices";
import EmptyActivity from "@/components/empty-activity/empty-activity";
import EmptyOffer from "@/components/empty-offers/empty-offer";
import TaskItem from "@/components/task-item/task-item";
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";
import {ContextItemDto, ContextMultiSelect, HStack, ProgressBar, VStack} from "@trcitw/stardev-uikit-lib";
import {StageTypes} from "@/data/enums/stage-types";
import {useBaseStore} from "@/store/use-base.store";
import {useUpdateCustomValues} from "@/hooks/use-update-custom-values";
import TemplateField from "@/components/template-field/template-field";
import useUpdateOrder from "@/hooks/use-update-order";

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
        onCreateInvoice,
        updateTasksOrder,
        updateSubtasksOrder,
        updateFieldsOrder
    } = useLeadPreviewStore(state => state, shallow)

    const {
        showOfferPreview
    } = useOfferPreviewStore(state => state, shallow)

    const {
        stages,
    } = useBaseStore(state => state, shallow)

    const {
        values,
        updateValue,
    } = useUpdateCustomValues(lead?.customFieldValues ?? [])

    const {
        orderedValues: orderedFieldValues,
        onReorder: onReorderFieldValues
    } = useUpdateOrder(values, updateFieldsOrder)

    const {
        orderedValues,
        onReorder
    } = useUpdateOrder(leadTasks, updateTasksOrder)

    const [comment, setComment] = useState<string>()
    const [currLeadStage, setLeadStage] = useState<ContextItemDto>()
    const [taskExpanded, setTaskExpanded] = useState(false)

    const contextDtoStages = stages
        .filter(i => i.stageType === StageTypes.LEAD)
        .map<ContextItemDto>(i => ({ id: i.id, text: i.name, order: i.order }))

    useEffect(() => {
        fetchLeadActivity()

        if (lead) {
            if (lead.stage) {
                const dtoStage: ContextItemDto = {
                    id: lead.stage.id,
                    text: lead.stage.name,
                    type: `${lead.stage.id}`
                }
                setLeadStage(dtoStage)
            }
        }
    }, [lead])

    const createCommentFunc = () => {
        const dto: CreateLeadCommentDto = {
            leadId: lead?.id,
            text: comment
        }
        createComment(dto)
    }

    const onUpdateFieldValue = <T extends ContextItemDto>(value: string | number | boolean | Date | T[], id: number) => {
        const dto = updateValue(value, id)
        if (!lead || !dto) return
        updateLead({ id: lead?.id, customFieldValues: [dto] })
    }

    const calcStageProgress = () => {
        const leadStages = stages
            .filter(i => i.stageType === StageTypes.LEAD)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        const currIndex = leadStages.findIndex(e => e.id === lead?.stageId)
        return (currIndex + 1) / leadStages.length * 100
    }

    const onUpdateStageSelection = (selection: ContextItemDto[]) => {
        const selectedStage = selection.at(0)
        if (lead === undefined || selectedStage === undefined || isNaN(Number(selectedStage.id))) return
        updateLead({ id: lead.id, stageId: Number(selectedStage.id) })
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
                        <Reorder.Group
                            style={{display: 'flex', gap: 20, flexWrap: 'nowrap', flexDirection: 'column' }}
                            onReorder={onReorderFieldValues}
                            values={orderedFieldValues}
                            axis="y"
                            as='div'
                        >
                            {
                                orderedFieldValues.map((i, index) => (
                                    <Reorder.Item
                                        dragElastic={0.1}
                                        value={i}
                                        key={i.key}
                                        as='div'
                                    >
                                        <TemplateField
                                            key={i.id}
                                            type={i.fieldType}
                                            hint={i.name}
                                            value={i.value}
                                            enumValues={i.customEnums}
                                            isEnumSingleSelect={i.isSingleSelectEnum}
                                            selectedEnumValues={i.selectedEnumValues}
                                            isEditable={true}
                                            onUpdate={val => onUpdateFieldValue(val, i.id)}
                                        />
                                    </Reorder.Item>
                                ))
                            }
                        </Reorder.Group>

                        <ContextMultiSelect
                            hint={'Стадия лида'}
                            values={contextDtoStages}
                            isSingleSelect={true}
                            isEditable={true}
                            sort={'asc'}
                            selected={currLeadStage ? [currLeadStage] : []}
                            onUpdateSelected={onUpdateStageSelection}
                        />

                        <ProgressBar
                            progressPercent={calcStageProgress()}
                            prompt={'ProgressBar'}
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
                                        key={i.id}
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
                                        key={i.id}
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
                    <AnimatePresence>
                        {
                            leadTasks.length > 0 &&
                            <Reorder.Group
                                style={{display: 'flex', gap: 10, flexWrap: 'nowrap', flexDirection: 'column' }}
                                onReorder={onReorder}
                                values={orderedValues}
                                axis="y"
                                as='div'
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
                            </Reorder.Group>
                        }
                    </AnimatePresence>

                    {
                        leadTasks.length > 3 &&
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