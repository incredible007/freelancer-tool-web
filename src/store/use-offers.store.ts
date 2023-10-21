import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {BaseInterface} from "@/store/index";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {OfferModel} from "@/data/models/offer/offer.model";
import {OfferCommentModel} from "@/data/models/offer/offer-comment.model";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";

interface OffersStoreState extends BaseInterface {
    offers: OfferModel[]
    selectedOffers: OfferModel[]
    offerComments: OfferCommentModel[]

    isCreateModelActive: boolean

    previewOfferModel?: OfferModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: OfferModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateOfferSelection: (lead: OfferModel) => void

    fetchOffers: () => void
    fetchOfferComments: () => void
    destroyOffers: () => void
    createOffer: (dto: CreateOfferDto) => void
    createComment: (dto: CreateOfferCommentDto) => void
    updateOffer: (dto: UpdateLeadDto) => void
    searchOffers: (value: string) => void
}

export const useOffersStore = create(
    persist<OffersStoreState>(
        (set, get, store) => ({
            offers: [],
            selectedOffers: [],
            offerComments: [],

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
                previewOfferModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewOfferModel: undefined,
                offerComments: []
            }),
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateOfferSelection: (lead) => {
                const isInclude = get().selectedOffers.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedOffers.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedOffers]
                set({
                    selectedOffers: isInclude ? exclude : include
                })
            },

            fetchOffers: async () => {
                set({ isFetching: true })
                try {
                    const res = await OffersRepository.fetchOffers({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        offers: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyOffers: async () => {
                try {
                    await OffersRepository.destroyOffers(get().selectedOffers.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        offers: get().offers.filter(i => get().selectedOffers.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedOffers: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createOffer: async (dto) => {
                try {
                    const res = await OffersRepository.createOffer(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        offers: [res, ...get().offers],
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
            searchOffers: async (value: string) => {
            },
            createComment: async (dto) => {
                try {
                    const res = await OffersRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        offerComments: [res, ...get().offerComments],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            fetchOfferComments: async () => {
                const id = get().previewOfferModel?.id
                if (!id) return
                try {
                    const res = await OffersRepository.fetchComments(id)
                    set({
                        offerComments: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateOffer: async (dto) => {
                try {
                    const res = await OffersRepository.updateOffer(dto)
                    const success = { id: makeId(), message: 'Данные лида сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        offers: get().offers.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewOfferModel: undefined,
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
            name: 'useOffersStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)