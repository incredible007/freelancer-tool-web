import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead.model";
import {OfferCommentModel} from "@/data/models/offer-comment.model";
import {OfferServiceTaskModel} from "@/data/models/offer-service-task.model";
import {OfferActivityModel} from "@/data/models/offer-activity.model";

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

    _count?: {
        invoices?: number,
        tasks?: number
    }

    offerActivity?: OfferActivityModel[]
    client?: ClientModel
    lead?: LeadModel
    offerComments?: OfferCommentModel[]
    offerServiceTasks?: OfferServiceTaskModel[]
}