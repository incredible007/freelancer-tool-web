import {UpdateOfferServiceSubtaskDto} from "@/data/dto/offer/update-offer-service-subtask.dto";

export interface UpdateOfferServiceTaskDto {
    id: number
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number

    offerServiceSubtasks?: UpdateOfferServiceSubtaskDto[]
}