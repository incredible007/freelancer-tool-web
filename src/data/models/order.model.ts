import {ClientModel} from "@/data/models/client.model";
import {OfferModel} from "@/data/models/offer/offer.model";

export interface OrderModel {
    id: number
    createdAt?: Date
    name?: string
    deadline?: Date

    client?: ClientModel
    offer?: OfferModel
}