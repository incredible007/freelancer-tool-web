import {OfferItemModel} from "@/data/models/offer/offer-item.model";
import {StateCreator} from "zustand";
import {OffersRepository} from "@/data/repositories/offers.repository";
import {OfferPreviewStoreState} from "@/store/offer-preview/use-offer-preview.store";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";
import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";
import {OfferModel} from "@/data/models/offer/offer.model";

export interface OfferItemState {
    isCreateOfferItemActive: boolean
    isUpdateOfferItemActive: boolean
    isConfirmDeleteOfferItemActive: boolean
    updateOfferItemModel?: OfferItemModel
    destroyOfferItemModel?: OfferItemModel

    dismissDestroyOfferItem: () => void
    onCreateOfferItem: () => void
    dismissCreateOfferItem: () => void
    onUpdateOfferItem: (val: OfferItemModel) => void
    dismissUpdateOfferItem: () => void
    onDestroyOfferItem: (val: OfferItemModel) => void

    // async
    destroyOfferItem: () => void
    updateOfferItemsOrder: (arr: UpdateOfferItemDto[]) => void
    updateOfferSubItemsOrder: (arr: UpdateOfferSubItemDto[]) => void
    createOfferItem: (dto: CreateOfferItemDto) => void
    updateOfferItem: (val: UpdateOfferItemDto) => void
}

export const useOfferItemStore: StateCreator<
    OfferPreviewStoreState & OfferItemState,
    [],
    [],
    OfferItemState
> = (set, get, store) => ({
    isConfirmDeleteOfferItemActive: false,
    isUpdateOfferItemActive: false,
    isCreateOfferItemActive: false,

    onDestroyOfferItem: (val) => set({
        isConfirmDeleteOfferItemActive: true,
        destroyOfferItemModel: val
    }),

    dismissDestroyOfferItem: () => set({
        isConfirmDeleteOfferItemActive: false,
        destroyOfferItemModel: undefined
    }),

    onUpdateOfferItem: (val) => set({
        isUpdateOfferItemActive: true,
        updateOfferItemModel: val
    }),

    dismissUpdateOfferItem: () => set({
        isUpdateOfferItemActive: false,
        updateOfferItemModel: undefined
    }),

    onCreateOfferItem: () => set({
        isCreateOfferItemActive: true
    }),

    dismissCreateOfferItem: () => set({
        isCreateOfferItemActive: false
    }),

    // async

    updateOfferItem: async (dto) => {
        const offer = get().offer
        if (!dto || !offer) return
        try {
            const res = await OffersRepository.updateOfferItem(dto)
            set({
                offer: {
                    ...offer,
                    items: offer.items?.map(i => i.id === res.id ? res : i)
                },
                isUpdateOfferItemActive: false,
                updateOfferItemModel: undefined
            })
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            get().appendMessage(success)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            get().appendMessage(failure)
        }
    },

    updateOfferItemsOrder: async (arr) => {
        try {
            await OffersRepository.updateOfferItemsOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            get().appendMessage(failure)
        }
    },

    updateOfferSubItemsOrder: async (arr) => {
        try {
            await OffersRepository.updateOfferSubItemsOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            get().appendMessage(failure)
        }
    },

    createOfferItem: async (dto) => {
        try {
            const res = await OffersRepository.createServiceTask({ ...dto, offerId: get().offer?.id })
            const offer = get().offer
            if (!offer) return
            const offerUpdate: OfferModel = {
                ...offer,
                items: [...offer.items ?? [], res]
            }
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            get().appendMessage(success)
            set({
                offer: offerUpdate,
                isCreateOfferItemActive: false
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            get().appendMessage(failure)
        }
    },

    destroyOfferItem: async () => {
        const id = get().destroyOfferItemModel?.id
        if (!id) return
        try {
            await OffersRepository.deleteServiceTask(id)
            const offer = get().offer
            if (!offer) return
            const offerUpdate: OfferModel = {
                ...offer,
                items: offer.items?.filter(i => i.id !== id)
            }
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            get().appendMessage(success)
            set({
                offer: offerUpdate,
                isConfirmDeleteOfferItemActive: false,
                destroyOfferItemModel: undefined
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            get().appendMessage(failure)
        }
    },
})