import {CreateOfferServiceSubtaskDto} from "@/data/dto/create-offer-service-subtask.dto";

export interface CreateOfferServiceTaskDto {
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number

    offerServiceSubtasks?: CreateOfferServiceSubtaskDto[]
}