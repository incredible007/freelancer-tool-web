import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadModel} from "@/data/models/lead.model";
import {LeadCommentModel} from "@/data/models/lead-comment.model";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {LeadActivityModel} from "@/data/models/lead-activity.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {OfferModel} from "@/data/models/offer.model";
import {OfferActivityModel} from "@/data/models/offer-activity.model";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import {UpdateOfferDto} from "@/data/dto/offer/update-offer.dto";
import {OffersRepository} from "@/data/repositories/offers.repository";

interface OfferPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    offer?: OfferModel
    offerActivity: OfferActivityModel[]
    offerTasks: TaskModel[]
    selectedInvoices: InvoiceModel[]

    isConfirmDeleteActive: boolean
    isCreateTaskActive: boolean

    messages: SystemNotificationDto[]
    appendMessage: (message: SystemNotificationDto) => void
    detachMessage: (message: SystemNotificationDto) => void

    showOfferPreview: (value: OfferModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    onCreateTask: () => void
    dismissCreateTask: () => void
    updateInvoicesSelection: (val: InvoiceModel) => void

    fetchOfferModel: () => void
    fetchTasks: () => void
    fetchOfferActivity: () => void
    destroyOffer: () => void
    createComment: (dto: CreateOfferCommentDto) => void
    updateOffer: (dto: UpdateOfferDto) => void
    createTask: (dto: CreateTaskDto) => void
    createSubtask: (dto: CreateSubtaskDto) => void
    updateSubtask: (dto: UpdateSubtaskDto) => void
}

export const useOfferPreviewStore = create(
    persist<OfferPreviewStoreState>(
        (set, get, store) => ({
            isFetching: true,
            isPreviewModalActive: false,
            offerActivity: [],
            offerTasks: [],
            selectedInvoices: [],
            selectedOffers: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,
            isCreateTaskActive: false,

            messages: [],
            appendMessage: (message) => set({
                messages: [...get().messages, message]
            }),
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            showOfferPreview: (value) => {
                set({
                    isPreviewModalActive: true,
                    offer: value
                })
                get().fetchOfferModel()
            },
            dismissPreview: () => set({
                isPreviewModalActive: false,
                offer: undefined,
                offerActivity: []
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
            onCreateTask: () => set({
                isCreateTaskActive: true
            }),
            dismissCreateTask: () => set({
                isCreateTaskActive: false
            }),
            updateInvoicesSelection: (lead) => {
                const isInclude = get().selectedInvoices.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedInvoices.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedInvoices]
                set({
                    selectedInvoices: isInclude ? exclude : include
                })
            },

            fetchOfferModel: async () => {
                const id = get().offer?.id
                if (!id) return
                set({ isFetching: true })
                try {
                    const res = await OffersRepository.fetchOfferModel(id)
                    get().fetchTasks()
                    set({
                        offer: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            fetchOfferActivity: async () => {
                const id = get().offer?.id
                if (!id) return
                try {
                    const res = await LeadsRepository.fetchComments(id)
                    set({
                        offerActivity: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            destroyOffer: async () => {
            },
            createComment: async (dto: CreateLeadCommentDto) => {
                try {
                    const res = await LeadsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        offerActivity: [res, ...get().offerActivity],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateOffer: async (dto: UpdateLeadDto) => {
                try {
                    const res = await LeadsRepository.updateLead(dto)
                    const success = { id: makeId(), message: 'Данные предложения сохранены', type: SystemNotificationType.SUCCESS }
                    set({
                        offer: res,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            fetchTasks: async () => {
                try {
                    const res = await TasksRepository.fetchTasks({ take: 10 }, { isDone: false, leadId: get().offer?.id })
                    set({
                        offerTasks: res,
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
                    const res = await TasksRepository.createTask({ ...dto, leadId: get().offer?.id})
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        offerTasks: [res, ...get().offerTasks],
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
            }
        }),
        {
            name: 'useOfferPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)