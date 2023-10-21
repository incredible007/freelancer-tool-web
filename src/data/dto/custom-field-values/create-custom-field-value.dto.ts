import {FieldTypes} from "@/data/enums/field-types";
import {CustomEnumModel} from "@/data/models/custom-enum.model";

export interface CreateCustomFieldValueDto {
    fieldType?: FieldTypes
    name?: string
    value?: string | boolean | number | object | string[]
    isHidden?: boolean
    isRequired?: boolean
    order?: number
    customFieldTemplateId?: number
    isSingleSelectEnum?: boolean

    leadId?: number
    offerId?: number
    invoiceId?: number
    clientId?: number
    taskId?: number
    orderId?: number
    noteId?: number
    offerItemId?: number
    invoiceItemId?: number

    customEnums?: CustomEnumModel[]
    selectedEnumValues?: CustomEnumModel[]
}