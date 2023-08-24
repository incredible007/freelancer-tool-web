import {InvoiceServiceModel} from "@/data/models/invoice-service.model";

export interface InvoiceModel {
    id: number
    createdAt?: Date
    description?: string
    amount?: number

    invoiceServices?: InvoiceServiceModel[]
}