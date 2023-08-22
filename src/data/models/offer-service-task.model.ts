import {OfferServiceSubtaskModel} from "@/data/models/offer-service-subtask.model";

export interface OfferServiceTaskModel {
    id: number
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number

    offerServiceSubtasks?: OfferServiceSubtaskModel[]
}