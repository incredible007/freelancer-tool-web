import {UnitTypes} from "@/data/enums/unit-types";
import {CreateInvoiceItemDto} from "@/data/dto/invoices/create-invoice-item.dto";

export interface UpdateInvoiceItemDto {
    id: number
    name?: string
    description?: string
    invoiceId?: number
    unitType?: UnitTypes
    amount?: number
    costPerUnit?: number
    costTotal?: number
    discountPercent?: number
    vatPercent?: number
}