import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";

export interface UpdateOfferItemDto {
    id: number
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number
    offerId?: number
    order?: number

    subItems?: UpdateOfferSubItemDto[]
}