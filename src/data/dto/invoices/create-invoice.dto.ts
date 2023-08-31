import {CreateInvoiceItemDto} from "@/data/dto/invoices/create-invoice-item.dto";

export interface CreateInvoiceDto {
    orderId?: number
    clientId?: number
    leadId?: number
    bankDetailId?: number
    amount?: number

    invoiceItems?: CreateInvoiceItemDto[]
}