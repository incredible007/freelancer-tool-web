import {InvoiceModel} from "@/data/models/invoice.model";
import {UnitTypes} from "@/data/enums/unit-types";

export interface InvoiceItemModel {
    id: number
    createdAt?: Date
    name?: string
    description?: string
    unitType?: UnitTypes
    amount?: number
    costPerUnit?: number
    costTotal?: number
    discountPercent?: number
    vatPercent?: number

    invoice?: InvoiceModel
}