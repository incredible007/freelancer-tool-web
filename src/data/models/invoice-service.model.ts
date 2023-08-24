import {InvoiceModel} from "@/data/models/invoice.model";

export interface InvoiceServiceModel {
    id: number
    createdAt?: Date
    name?: string
    description?: string
    timeAmountSec?: number
    price?: number

    invoice?: InvoiceModel
}