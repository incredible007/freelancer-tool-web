import {UpdateOfferServiceTaskDto} from "@/data/dto/update-offer-service-task.dto";

export interface UpdateOfferDto {
    id: number
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date

    offerServiceTasks?: UpdateOfferServiceTaskDto[]
}