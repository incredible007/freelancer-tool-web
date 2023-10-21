import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";

export interface CustomEnumModel {
    id: number
    name?: string
    order?: number
    customFieldTemplateId?: number
    customFieldValueId?: number

    customFieldTemplate?: CustomFieldTemplateModel
    customFieldValue?: CustomFieldValueModel
}