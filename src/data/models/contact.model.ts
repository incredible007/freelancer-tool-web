import {ContactTypes} from "@/data/enums/contact-types";

export interface ContactModel {
    id: number
    createdAt?: Date
    clientId?: number
    leadId?: number
    contactType?: ContactTypes
    value?: string
}