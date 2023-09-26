import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";

export interface CreateOfferDto {
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date
    stageId?: number

    items?: CreateOfferItemDto[]
}