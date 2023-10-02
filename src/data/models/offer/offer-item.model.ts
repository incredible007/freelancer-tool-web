import {OfferSubItemModel} from "@/data/models/offer/offer-sub-item.model";

export interface OfferItemModel {
    id: number
    createdAt?: Date
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number
    isRequired?: boolean
    order?: number

    subItems?: OfferSubItemModel[]
}