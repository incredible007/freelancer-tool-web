import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {InvoiceModel} from "@/data/models/invoice.model";
import {OfferModel} from "@/data/models/offer/offer.model";
import {OfferActivityModel} from "@/data/models/offer/offer-activity.model";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import {UpdateOfferDto} from "@/data/dto/offer/update-offer.dto";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {OfferItemState, useOfferItemStore} from "@/store/offer-preview/use-offer-item.store";
import {OfferTasksState, useOfferTasksStore} from "@/store/offer-preview/use-offer-tasks.store";

export interface OfferPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    offer?: OfferModel
    offerActivity: OfferActivityModel[]
    selectedInvoices: InvoiceModel[]

    isConfirmDeleteActive: boolean

    messages: SystemNotificationDto[]
    appendMessage: (message: SystemNotificationDto) => void
    detachMessage: (message: SystemNotificationDto) => void

    showOfferPreview: (value: OfferModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateInvoicesSelection: (val: InvoiceModel) => void

    // async
    fetchOfferModel: () => void
    fetchOfferActivity: () => void
    destroyOffer: () => void
    createComment: (dto: CreateOfferCommentDto) => void
    updateOffer: (dto: UpdateOfferDto) => void
}

export const useOfferPreviewStore = create(
    persist<OfferPreviewStoreState & OfferItemState & OfferTasksState>(
        (set, get, store) => ({

            ...useOfferItemStore(set, get, store),
            ...useOfferTasksStore(set, get, store),

            isFetching: true,
            isPreviewModalActive: false,
            offerActivity: [],

            selectedInvoices: [],
            selectedOffers: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,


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
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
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
                    const res = await OffersRepository.fetchComments(id, { take: 100 })
                    set({
                        offerActivity: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            destroyOffer: async () => {
            },
            createComment: async (dto: CreateOfferCommentDto) => {
                try {
                    const res = await OffersRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        offerActivity: [res, ...get().offerActivity],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateOffer: async (dto: UpdateLeadDto) => {
                try {
                    const res = await OffersRepository.updateOffer(dto)
                    const success = { id: makeId(), message: 'Данные предложения сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        offer: res,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },


        }),
        {
            name: 'useOfferPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)