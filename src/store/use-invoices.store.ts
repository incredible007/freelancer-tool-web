import {BaseInterface} from "@/store/index";
import {ClientModel} from "@/data/models/client.model";
import {ClientCommentModel} from "@/data/models/client-comment.model";
import {CreateClientDto} from "@/data/dto/clients/create-client.dto";
import {CreateClientCommentDto} from "@/data/dto/clients/create-client-comment.dto";
import {UpdateClientDto} from "@/data/dto/clients/update-client.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {ClientsRepository} from "@/data/repositories/clients.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {InvoiceModel} from "@/data/models/invoice.model";
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";
import {UpdateInvoiceDto} from "@/data/dto/invoices/update-invoice.dto";
import {InvoicesRepository} from "@/data/repositories/invoices.repository";

interface InvoicesStoreState extends BaseInterface {
    invoices: InvoiceModel[]
    selectedInvoices: InvoiceModel[]

    isCreateModelActive: boolean

    previewInvoiceModel?: InvoiceModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: ClientModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateInvoicesSelection: (lead: InvoiceModel) => void

    fetchInvoices: () => void
    destroyInvoices: () => void
    createInvoice: (dto: CreateInvoiceDto) => void
    updateInvoice: (dto: UpdateInvoiceDto) => void
    searchInvoices: (value: string) => void
}

export const useInvoicesStore = create(
    persist<InvoicesStoreState>(
        (set, get, store) => ({
            invoices: [],
            selectedInvoices: [],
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
                previewInvoiceModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewInvoiceModel: undefined,
            }),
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

            fetchInvoices: async () => {
                set({ isFetching: true })
                try {
                    const res = await InvoicesRepository.fetchInvoices({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        invoices: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyInvoices: async () => {
                try {
                    await ClientsRepository.destroyClients(get().selectedInvoices.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        invoices: get().invoices.filter(i => get().selectedInvoices.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedInvoices: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createInvoice: async (dto: CreateLeadDto) => {
                try {
                    const res = await ClientsRepository.createClient(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        invoices: [res, ...get().invoices],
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
            searchInvoices: async (value: string) => {
            },
            updateInvoice: async (dto) => {
                try {
                    const res = await ClientsRepository.updateClient(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationType.SUCCESS }
                    set({
                        invoices: get().invoices.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewInvoiceModel: undefined,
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
            name: 'useInvoicesStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)