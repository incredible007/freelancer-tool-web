import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead.model";

export interface OfferModel {
    id: number
    createdAt?: Date
    clientLastSeenTime?: Date
    viewsCount?: number
    clientId?: number
    leadId?: number
    specialExpiredAt?: Date
    clarification?: string
    name?: string
    totalPrice?: number

    client?: ClientModel
    lead?: LeadModel
}