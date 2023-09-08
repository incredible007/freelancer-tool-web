import {CreateOfferSubItemDto} from "@/data/dto/offer/create-offer-sub-item.dto";

export interface CreateOfferItemDto {
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number
    offerId?: number

    subItems?: CreateOfferSubItemDto[]
}