import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {LeadModel} from "@/data/models/lead.model";
import {BaseInterface} from "@/store/index";
import {CreateLeadDto} from "@/data/dto/create-lead.dto";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadsRepository} from "@/data/repositories/leads-repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";

interface LeadsStoreState extends BaseInterface {
    leads: LeadModel[]
    selectedLeads: LeadModel[]

    isCreateModelActive: boolean

    previewLead?: LeadModel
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
    destroyLead: (id: number) => void
    createLead: (dto: CreateLeadDto) => void
    searchLeads: (value: string) => void
}

export const useLeadsStore = create(
    persist<LeadsStoreState>(
        (set, get, store) => ({
            leads: [],
            selectedLeads: [],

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
                previewLead: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewLead: undefined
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
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyLead: async (id: number) => {
            },
            createLead: async (dto: CreateLeadDto) => {
                try {
                    const res = await LeadsRepository.createLead(dto)
                    set({
                        leads: [res, ...get().leads]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            searchLeads: async (value: string) => {
            }
        }),
        {
            name: 'useLeadsStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)