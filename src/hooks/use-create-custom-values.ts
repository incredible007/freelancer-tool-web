import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";
import {useEffect, useState} from "react";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";


interface UseFieldTemplateReturn {
    values: CreateCustomFieldValueDto[]
    updateValue: (value: string | number | boolean | undefined, fieldIndex: number) => void
}

export function useCreateCustomValues(fieldTemplates: CustomFieldTemplateModel[]): UseFieldTemplateReturn {

    const [valueDto, setValueDto] = useState<CreateCustomFieldValueDto[]>([])

    useEffect(() => {
        setValueDto(
            fieldTemplates
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .map(i => ({
                    ...i,
                    value: '',
                    customFieldTemplateId: i.id
                }))
        )
    }, [fieldTemplates])

    const updateCustomFieldValue = (value: string | number | boolean | undefined, fieldIndex: number) => {
        const dto: CreateCustomFieldValueDto = {
            ...valueDto.at(fieldIndex),
            value: value
        }
        setValueDto([
            ...valueDto.map((i, index) => index === fieldIndex ? dto : i)
        ])
    }

    return {
        values: valueDto,
        updateValue: updateCustomFieldValue
    }
}