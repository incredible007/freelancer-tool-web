import {CreateInvoiceItemDto} from "@/data/dto/invoices/create-invoice-item.dto";
import {CreateOfferToInvoicesDto} from "@/data/dto/offer/create-offer-to-invoices.dto";

export interface CreateInvoiceDto {
    description?: string
    orderId?: number
    clientId?: number
    leadId?: number
    bankDetailId?: number
    amount?: number

    invoiceItems?: CreateInvoiceItemDto[]
    offerToInvoices?: CreateOfferToInvoicesDto[]
}