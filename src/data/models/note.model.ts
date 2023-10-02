import {LeadModel} from "@/data/models/lead/lead.model";
import {OfferModel} from "@/data/models/offer/offer.model";

export interface NoteModel {
    id: number
    createdAt?: Date
    text?: string

    clientId?: number
    taskId?: number
    leadId?: number
    orderId?: number
    offerId?: number
    invoiceId?: number

    lead?: LeadModel
    offer?: OfferModel
}