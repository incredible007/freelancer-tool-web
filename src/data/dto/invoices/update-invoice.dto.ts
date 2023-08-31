import {UpdateInvoiceItemDto} from "@/data/dto/invoices/update-invoice-item.dto";

export interface UpdateInvoiceDto {
    id: number
    orderId?: number
    clientId?: number
    leadId?: number
    bankDetailId?: number
    amount?: number

    invoiceItems?: UpdateInvoiceItemDto[]
}