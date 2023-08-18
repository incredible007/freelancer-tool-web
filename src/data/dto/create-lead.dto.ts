import {ContactTypes} from "@/data/enums/contact-types";

export interface CreateLeadDto {
    name?: string
    phone?: string
    email?: string
    telegram?: string
    clientName?: string
    clientSecondName?: string
}