import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";

export interface UpdateLeadDto {
    id: number
    name?: string
    phone?: string
    email?: string
    telegram?: string
    clientName?: string
    clientSecondName?: string

    stageId?: number
    customFieldValues?: UpdateCustomFieldValueDto[]
}