import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";

export interface CreateLeadDto {
    stageId?: number
    customFieldValues: CreateCustomFieldValueDto[]
}