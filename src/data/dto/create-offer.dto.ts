import {CreateOfferServiceTaskDto} from "@/data/dto/create-offer-service-task.dto";

export interface CreateOfferDto {
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date

    offerServiceTasks?: CreateOfferServiceTaskDto[]
}