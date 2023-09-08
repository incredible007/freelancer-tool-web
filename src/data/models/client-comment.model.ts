import {ClientModel} from "@/data/models/client.model";

export interface ClientCommentModel {
    id: number
    createdAt?: Date
    text?: string
    leadId?: number

    client?: ClientModel
}