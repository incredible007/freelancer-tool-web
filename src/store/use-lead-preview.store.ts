import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadModel} from "@/data/models/lead/lead.model";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {LeadActivityModel} from "@/data/models/lead/lead-activity.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {OfferModel} from "@/data/models/offer.model";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";
import {InvoicesRepository} from "@/data/repositories/invoices.repository";
import {applyNextWorkerFixture} from "next/dist/experimental/testmode/playwright/next-worker-fixture";

interface LeadPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    lead?: LeadModel
    leadActivity: LeadActivityModel[]
    selectedInvoices: InvoiceModel[]
    selectedOffers: OfferModel[]

    isConfirmDeleteActive: boolean
    isConfirmConvertToClientActive: boolean
    isCreateTaskActive: boolean

    // tasks
    leadTasks: TaskModel[]
    fetchTasks: () => void
    onCreateTask: () => void
    dismissCreateTask: () => void
    updateTasksOrder: (arr: TaskModel[]) => void
    createTask: (dto: CreateTaskDto) => void
    createSubtask: (dto: CreateSubtaskDto) => void
    updateSubtask: (dto: UpdateSubtaskDto) => void
    updateSubtasksOrder: (dto: UpdateSubtaskDto[]) => void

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
    onDelete: () => void
    dismissDelete: () => void
    updateInvoicesSelection: (lead: InvoiceModel) => void
    updateOfferSelection: (offer: OfferModel) => void

    fetchLeadModel: () => void
    fetchLeadActivity: () => void
    destroyLead: () => void
    createComment: (dto: CreateLeadCommentDto) => void
    updateLead: (dto: UpdateLeadDto) => void
}

export const useLeadPreviewStore = create(
    persist<LeadPreviewStoreState>(
        (set, get, store) => ({
            isFetching: true,
            isPreviewModalActive: false,
            leadActivity: [],
            selectedInvoices: [],
            selectedOffers: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,
            isCreateTaskActive: false,

            // tasks
            leadTasks: [],
            updateTasksOrder: async (arr) => {
                const update = arr.map((i, index) => ({
                    ...i,
                    order: index + 1
                }))
                set({
                    leadTasks: update
                })
                try {
                    const res = await TasksRepository.updateTasksOrder(update)
                    if (res !== get().leadTasks) {
                        set({
                            leadTasks: res
                        })
                    }
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            onCreateTask: () => set({
                isCreateTaskActive: true
            }),
            dismissCreateTask: () => set({
                isCreateTaskActive: false
            }),
            fetchTasks: async () => {
                try {
                    const res = await TasksRepository.fetchTasks({ take: 10 }, { isDone: false, leadId: get().lead?.id })
                    set({
                        leadTasks: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createTask: async (dto) => {
                try {
                    const res = await TasksRepository.createTask({ ...dto, leadId: get().lead?.id})
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        leadTasks: [res, ...get().leadTasks],
                        isCreateTaskActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createSubtask: async (dto) => {
                try {
                    await TasksRepository.createSubtask(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateSubtask: async (dto) => {
                try {
                    await TasksRepository.updateSubtask(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateSubtasksOrder: async (dto: UpdateSubtaskDto[]) => {
                try {
                    const update = dto.map((i, index) => ({
                        ...i,
                        order: index + 1
                    }))
                    await TasksRepository.updateSubtasksOrder(update)
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },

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
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        isCreateInvoiceModalActive: false,
                        lead: update,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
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
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        isCreateOfferModalActive: false,
                        lead: update,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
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
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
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
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            destroyLead: async () => {
            },
            createComment: async (dto: CreateLeadCommentDto) => {
                try {
                    const res = await LeadsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        leadActivity: [res, ...get().leadActivity],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateLead: async (dto: UpdateLeadDto) => {
                try {
                    const res = await LeadsRepository.updateLead(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationType.SUCCESS }
                    set({
                        lead: res,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
        }),
        {
            name: 'useLeadPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)