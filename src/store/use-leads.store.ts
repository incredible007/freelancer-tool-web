import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {LeadModel} from "@/data/models/lead/lead.model";
import {BaseInterface} from "@/store/index";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {LeadCommentModel} from "@/data/models/lead/lead-comment.model";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";

interface LeadsStoreState extends BaseInterface {
    leads: LeadModel[]
    selectedLeads: LeadModel[]
    leadComments: LeadCommentModel[]

    isCreateModelActive: boolean

    previewLeadModel?: LeadModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: LeadModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateLeadSelection: (lead: LeadModel) => void

    fetchLeads: () => void
    fetchNextLeadsBatch: () => void
    fetchLeadComments: () => void
    destroyLeads: () => void
    createLead: (dto: CreateLeadDto) => void
    createComment: (dto: CreateLeadCommentDto) => void
    updateLead: (dto: UpdateLeadDto) => void
    searchLeads: (value: string) => void
    convertToClient: () => void
}

export const useLeadsStore = create(
    persist<LeadsStoreState>(
        (set, get, store) => ({
            leads: [],
            selectedLeads: [],
            leadComments: [],

            isCreateModelActive: false,

            isPreviewModalActive: false,

            isConfirmDeleteActive: false,

            isFetching: false,
            isBatching: false,
            isLastBatch: false,
            batchSize: 20,

            messages: [],
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            onCreate: () => set({
                isCreateModelActive: true
            }),
            dismissCreate: () => set({
                isCreateModelActive: false
            }),
            onShowPreview: (value) => set({
                isPreviewModalActive: true,
                previewLeadModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewLeadModel: undefined,
                leadComments: []
            }),
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateLeadSelection: (lead) => {
                const isInclude = get().selectedLeads.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedLeads.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedLeads]
                set({
                    selectedLeads: isInclude ? exclude : include
                })
            },

            fetchLeads: async () => {
                set({ isFetching: true })
                try {
                    const res = await LeadsRepository.fetchLeads({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        leads: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            fetchNextLeadsBatch: async () => {
                set({ isBatching: true })
                try {
                    const res = await LeadsRepository.fetchLeads({ take: get().batchSize, skip: get().leads.length })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        leads: [...get().leads, ...res]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isBatching: false })
            },
            destroyLeads: async () => {
                try {
                    await LeadsRepository.destroyLeads(get().selectedLeads.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        leads: get().leads.filter(i => get().selectedLeads.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedLeads: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createLead: async (dto: CreateLeadDto) => {
                try {
                    const res = await LeadsRepository.createLead(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        leads: [res, ...get().leads],
                        isCreateModelActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            searchLeads: async (value: string) => {
            },
            createComment: async (dto) => {
                try {
                    const res = await LeadsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        leadComments: [res, ...get().leadComments],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            fetchLeadComments: async () => {
                const id = get().previewLeadModel?.id
                if (!id) return
                try {
                    const res = await LeadsRepository.fetchComments(id)
                    set({
                        leadComments: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateLead: async (dto) => {
                try {
                    const res = await LeadsRepository.updateLead(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        leads: get().leads.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewLeadModel: undefined,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            convertToClient: async () => {
                const dto = get().previewLeadModel
                if (!dto) return
                try {
                    const res = await LeadsRepository.convertToClient(dto)
                    const success = { id: makeId(), message: 'Создан контакт на основании лида', type: SystemNotificationTypes.SUCCESS }
                    set({
                        leads: get().leads.filter(i => i.id !== dto.id),
                        isPreviewModalActive: false,
                        previewLeadModel: undefined,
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
            name: 'useLeadsStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)