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

interface LeadPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    lead?: LeadModel
    leadComments: LeadCommentModel[]

    isConfirmDeleteActive: boolean
    isConfirmConvertToClientActive: boolean

    messages: SystemNotificationDto[]
    detachMessage: (message: SystemNotificationDto) => void

    showLeadPreview: (value: LeadModel) => void
    dismissPreview: () => void
    onConvertToClient: () => void
    dismissConvertToClient: () => void
    onDelete: () => void
    dismissDelete: () => void

    fetchLeadModel: () => void
    fetchLeadComments: () => void
    destroyLead: () => void
    createComment: (dto: CreateLeadCommentDto) => void
    updateLead: (dto: UpdateLeadDto) => void
}

export const useLeadPreviewStore = create(
    persist<LeadPreviewStoreState>(
        (set, get, store) => ({
            isFetching: true,
            isPreviewModalActive: false,
            leadComments: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,

            messages: [],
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
                leadComments: []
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
            fetchLeadModel: async () => {
                const id = get().lead?.id
                if (!id) return
                set({ isFetching: true })
                try {
                    const res = await LeadsRepository.fetchLeadModel(id)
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
            fetchLeadComments: async () => {
                const id = get().lead?.id
                if (!id) return
                try {
                    const res = await LeadsRepository.fetchComments(id)
                    set({
                        leadComments: res,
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
                        leadComments: [res, ...get().leadComments],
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
            }
        }),
        {
            name: 'useLeadPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)