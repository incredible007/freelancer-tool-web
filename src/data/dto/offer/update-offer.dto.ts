import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";

export interface UpdateOfferDto {
    id: number
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date
    stageId?: number

    offerServiceTasks?: UpdateOfferItemDto[]
}