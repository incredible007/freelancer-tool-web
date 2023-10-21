import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadModel} from "@/data/models/lead/lead.model";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {LeadActivityModel} from "@/data/models/lead/lead-activity.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {OfferModel} from "@/data/models/offer/offer.model";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";
import {InvoicesRepository} from "@/data/repositories/invoices.repository";
import {applyNextWorkerFixture} from "next/dist/experimental/testmode/playwright/next-worker-fixture";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";
import {CustomFieldValuesRepository} from "@/data/repositories/custom-field-values.repository";
import {LeadTasksState, useLeadTasksStore} from "@/store/lead-preview/use-lead-tasks.store";

export interface LeadPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    lead?: LeadModel
    leadActivity: LeadActivityModel[]
    selectedInvoices: InvoiceModel[]
    selectedOffers: OfferModel[]

    isConfirmConvertToClientActive: boolean
    isCreateTaskActive: boolean

    // delete lead
    isConfirmDeleteActive: boolean
    onDelete: () => void
    dismissDelete: () => void
    destroyLead: () => void

    // invoice
    isCreateInvoiceModalActive: boolean
    onCreateInvoice: () => void
    dismissCreateInvoice: () => void
    createInvoice: (dto: CreateInvoiceDto) => void

    // offer
    isCreateOfferModalActive: boolean
    onCreateOffer: () => void
    dismissCreateOffer: () => void
    createOffer: (dto: CreateOfferDto) => void

    // system notification
    messages: SystemNotificationDto[]
    appendMessage: (message: SystemNotificationDto) => void
    detachMessage: (message: SystemNotificationDto) => void

    showLeadPreview: (value: LeadModel) => void
    dismissPreview: () => void
    onConvertToClient: () => void
    dismissConvertToClient: () => void
    updateInvoicesSelection: (lead: InvoiceModel) => void
    updateOfferSelection: (offer: OfferModel) => void

    fetchLeadModel: () => void
    fetchLeadActivity: () => void
    createComment: (dto: CreateLeadCommentDto) => void
    updateLead: (dto: UpdateLeadDto) => void
    updateFieldsOrder: (arr: UpdateCustomFieldValueDto[]) => void
}

export const useLeadPreviewStore = create(
    persist<LeadPreviewStoreState & LeadTasksState>(
        (set, get, store) => ({
            isFetching: true,
            isPreviewModalActive: false,
            leadActivity: [],
            selectedInvoices: [],
            selectedOffers: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,
            isCreateTaskActive: false,

            ...useLeadTasksStore(set, get, store),

            // leads
            isCreateInvoiceModalActive: false,
            onCreateInvoice: () => set({
                isCreateInvoiceModalActive: true,
            }),
            dismissCreateInvoice: () => set({
                isCreateInvoiceModalActive: false,
            }),
            createInvoice: async (dto) => {
                const lead = get().lead
                if (!lead) return
                try {
                    const res = await InvoicesRepository.createInvoice(dto)
                    const update: LeadModel = {
                        ...lead,
                        invoices: [...lead.invoices ?? [], res],
                        _count: {
                            ...lead._count,
                            invoices: (lead._count?.invoices ?? 0) + 1
                        }
                    }
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        isCreateInvoiceModalActive: false,
                        lead: update,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },

            // offers
            isCreateOfferModalActive: false,
            onCreateOffer: () => set({
                isCreateOfferModalActive: true
            }),
            dismissCreateOffer: () => set({
                isCreateOfferModalActive: false
            }),
            createOffer: async (dto) => {
                const lead = get().lead
                if (!lead) return
                try {
                    const res = await OffersRepository.createOffer(dto)
                    const update: LeadModel = {
                        ...lead,
                        offers: [...lead.offers ?? [], res],
                        _count: {
                            ...lead._count,
                            offers: (lead._count?.offers ?? 0) + 1
                        }
                    }
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        isCreateOfferModalActive: false,
                        lead: update,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },

            // system notifications
            messages: [],
            appendMessage: (message) => set({
                messages: [...get().messages, message]
            }),
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            showLeadPreview: (value) => {
                set({
                    isPreviewModalActive: true,
                    lead: value
                })
                get().fetchLeadModel()
            },
            dismissPreview: () => set({
                isPreviewModalActive: false,
                lead: undefined,
                leadActivity: []
            }),
            onConvertToClient: () => {
            },
            dismissConvertToClient: () => {
            },
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateInvoicesSelection: (lead) => {
                const isInclude = get().selectedInvoices.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedInvoices.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedInvoices]
                set({
                    selectedInvoices: isInclude ? exclude : include
                })
            },
            updateOfferSelection: (lead) => {
                const isInclude = get().selectedOffers.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedOffers.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedOffers]
                set({
                    selectedOffers: isInclude ? exclude : include
                })
            },

            fetchLeadModel: async () => {
                const id = get().lead?.id
                if (!id) return
                set({ isFetching: true })
                try {
                    const res = await LeadsRepository.fetchLeadModel(id)
                    get().fetchTasks()
                    set({
                        lead: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            fetchLeadActivity: async () => {
                const id = get().lead?.id
                if (!id) return
                try {
                    const res = await LeadsRepository.fetchComments(id)
                    set({
                        leadActivity: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            destroyLead: async () => {
                const id = get().lead?.id
                if (!id) return
                try {
                    await LeadsRepository.destroyLeads([id])
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        isPreviewModalActive: false,
                        isConfirmDeleteActive: false,
                        lead: undefined,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createComment: async (dto: CreateLeadCommentDto) => {
                try {
                    const res = await LeadsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        leadActivity: [res, ...get().leadActivity],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateLead: async (dto: UpdateLeadDto) => {
                try {
                    const res = await LeadsRepository.updateLead(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        lead: res,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateFieldsOrder: async (arr: UpdateCustomFieldValueDto[]) => {
                try {
                    await CustomFieldValuesRepository.updateCustomFieldValuesOrder(arr)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            }
        }),
        {
            name: 'useLeadPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)