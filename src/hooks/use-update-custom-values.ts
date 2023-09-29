import {useEffect, useMemo, useState} from "react";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";


interface UseUpdateCustomValuesReturn {
    values: UpdateCustomFieldValueDto[]
    updateValue: (value: string | number | boolean | undefined, fieldIndex: number) => UpdateCustomFieldValueDto | undefined
}

export function useUpdateCustomValues(customValues: CustomFieldValueModel[]): UseUpdateCustomValuesReturn {

    const [valueDto, setValueDto] = useState<UpdateCustomFieldValueDto[]>([])

    useEffect(() => {
        setValueDto(
            customValues
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .map(i => ({
                    ...i,
                }))
        )
    }, [customValues])

    const updateCustomFieldValue = (value: string | number | boolean | undefined, fieldIndex: number): UpdateCustomFieldValueDto | undefined => {
        const fieldValue = valueDto.at(fieldIndex)
        if (!fieldValue) return undefined
        const dto: UpdateCustomFieldValueDto = {
            ...fieldValue,
            value: value
        }
        setValueDto([
            ...valueDto.map((i, index) => index === fieldIndex ? dto : i)
        ])
        return dto
    }

    return {
        values: valueDto,
        updateValue: updateCustomFieldValue
    }
}