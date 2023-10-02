import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead/lead.model";
import {OfferCommentModel} from "@/data/models/offer/offer-comment.model";
import {OfferItemModel} from "@/data/models/offer/offer-item.model";
import {OfferActivityModel} from "@/data/models/offer/offer-activity.model";
import {StageModel} from "@/data/models/stage.model";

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
    uuid?: string
    description?: string
    offerNumber?: string
    stageId?: number

    _count?: {
        invoices?: number,
        tasks?: number
    }

    offerActivity?: OfferActivityModel[]
    client?: ClientModel
    lead?: LeadModel
    offerComments?: OfferCommentModel[]
    items?: OfferItemModel[]
    stage?: StageModel
}