import {InvoiceItemModel} from "@/data/models/invoice-item.model";
import {BankDetailModel} from "@/data/models/bank-detail.model";
import {OrderModel} from "@/data/models/order.model";
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead/lead.model";

export interface InvoiceModel {
    id: number
    createdAt?: Date
    description?: string
    amount?: number
    orderId?: number
    clientId?: number
    leadId?: number
    bankDetailId?: number
    isArchive?: boolean

    bankDetail?: BankDetailModel
    order?: OrderModel
    client?: ClientModel
    lead?: LeadModel
    invoiceItems?: InvoiceItemModel[]
}