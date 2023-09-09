import {OfferSubItemModel} from "@/data/models/offer-sub-item.model";

export interface OfferItemModel {
    id: number
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number
    isRequired?: boolean

    subItems?: OfferSubItemModel[]
}