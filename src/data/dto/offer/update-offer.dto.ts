import {UpdateOfferServiceTaskDto} from "@/data/dto/offer/update-offer-service-task.dto";

export interface UpdateOfferDto {
    id: number
    clientId?: number
    leadId?: number
    clarification?: string
    name?: string
    totalPrice?: number
    specialExpiredAt?: Date
    stageId?: number

    offerServiceTasks?: UpdateOfferServiceTaskDto[]
}