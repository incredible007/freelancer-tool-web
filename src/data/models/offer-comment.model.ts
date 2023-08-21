import {OfferModel} from "@/data/models/offer.model";

export interface OfferCommentModel {
    id: number
    createdAt?: Date
    text?: string
    leadId?: number

    offer?: OfferModel
}