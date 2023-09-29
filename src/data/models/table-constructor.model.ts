import {TableTypes} from "@/data/enums/table-types";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";

export interface TableConstructorModel {
    readonly id: number
    customFieldTemplateId: number
    customOrder?: number
    tableType?: TableTypes
    columnWidth?: number
    customFieldKey?: string
    columnName?: string
    customFieldTemplate?: CustomFieldTemplateModel
}