import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";

export interface CreateOfferDto {
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date

    offerServiceTasks?: CreateOfferServiceTaskDto[]
}