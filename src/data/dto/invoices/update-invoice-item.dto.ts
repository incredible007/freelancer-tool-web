import {UnitTypes} from "@/data/enums/unit-types";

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