import {LeadModel} from "@/data/models/lead.model";

export interface LeadCommentModel {
    id: number
    createdAt?: Date
    text?: string
    leadId?: number

    lead?: LeadModel
}