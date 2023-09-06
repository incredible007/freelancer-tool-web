import {CreateOfferServiceSubtaskDto} from "@/data/dto/offer/create-offer-service-subtask.dto";

export interface CreateOfferServiceTaskDto {
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number
    offerId?: number

    offerServiceSubtasks?: CreateOfferServiceSubtaskDto[]
}