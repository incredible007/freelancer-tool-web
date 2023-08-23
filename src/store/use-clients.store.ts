import {BaseInterface} from "@/store/index";
import {LeadModel} from "@/data/models/lead.model";
import {LeadCommentModel} from "@/data/models/lead-comment.model";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {ClientModel} from "@/data/models/client.model";
import {ClientCommentModel} from "@/data/models/client-comment.model";
import {CreateClientDto} from "@/data/dto/clients/create-client.dto";
import {CreateClientCommentDto} from "@/data/dto/clients/create-client-comment.dto";
import {UpdateClientDto} from "@/data/dto/clients/update-client.dto";
import {ClientsRepository} from "@/data/repositories/clients.repository";

interface ClientsStoreState extends BaseInterface {
    clients: ClientModel[]
    selectedClients: ClientModel[]
    clientComments: ClientCommentModel[]

    isCreateModelActive: boolean

    previewClientModel?: ClientModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: ClientModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateClientSelection: (lead: ClientModel) => void

    fetchClients: () => void
    fetchClientComments: () => void
    destroyClients: () => void
    createClient: (dto: CreateClientDto) => void
    createComment: (dto: CreateClientCommentDto) => void
    updateClient: (dto: UpdateClientDto) => void
    searchClients: (value: string) => void
}

export const useClientsStore = create(
    persist<ClientsStoreState>(
        (set, get, store) => ({
            clients: [],
            selectedClients: [],
            clientComments: [],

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
                previewClientModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewClientModel: undefined,
                clientComments: []
            }),
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateClientSelection: (lead) => {
                const isInclude = get().selectedClients.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedClients.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedClients]
                set({
                    selectedClients: isInclude ? exclude : include
                })
            },

            fetchClients: async () => {
                set({ isFetching: true })
                try {
                    const res = await ClientsRepository.fetchClients({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        clients: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyClients: async () => {
                try {
                    await ClientsRepository.destroyClients(get().selectedClients.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        clients: get().clients.filter(i => get().selectedClients.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedClients: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createClient: async (dto: CreateLeadDto) => {
                try {
                    const res = await ClientsRepository.createClient(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        clients: [res, ...get().clients],
                        isCreateModelActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            searchClients: async (value: string) => {
            },
            createComment: async (dto) => {
                try {
                    const res = await ClientsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        clientComments: [res, ...get().clientComments],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            fetchClientComments: async () => {
                const id = get().previewClientModel?.id
                if (!id) return
                try {
                    const res = await ClientsRepository.fetchComments(id)
                    set({
                        clientComments: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateClient: async (dto) => {
                try {
                    const res = await ClientsRepository.updateClient(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationType.SUCCESS }
                    set({
                        clients: get().clients.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewClientModel: undefined,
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
            name: 'useClientsStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)