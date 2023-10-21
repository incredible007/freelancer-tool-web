import {EntityTypes} from "@/data/enums/entity-types";
import {FieldTypes} from "@/data/enums/field-types";
import {CustomEnumModel} from "@/data/models/custom-enum.model";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";

export interface CustomFieldTemplateModel {
    readonly id: number
    updatedAt?: Date
    availableEntityTypes?: EntityTypes[]
    fieldType?: FieldTypes
    name?: string
    order?: number
    isHidden?: boolean
    isRequired?: boolean
    isSingleSelectEnum?: boolean
    customEnums?: CustomEnumModel[]
    customFieldValues?: CustomFieldValueModel[]
}