import {FieldTypes} from "@/data/enums/field-types";

export interface CreateCustomFieldValueDto {
    fieldType?: FieldTypes
    name?: string
    value?: string | boolean | number | object
    isHidden?: boolean
    isRequired?: boolean
    order?: number
    customFieldTemplateId?: number

    leadId?: number
    offerId?: number
    invoiceId?: number
    clientId?: number
    taskId?: number
    orderId?: number
    noteId?: number
    offerItemId?: number
    invoiceItemId?: number
}