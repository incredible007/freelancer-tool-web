import {useEffect, useState} from "react";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";
import {makeNumberId} from "@/utils/make-id";

interface UseHook extends UpdateCustomFieldValueDto {
    key: number | string
}

interface UseUpdateCustomValuesReturn {
    values: UseHook[]
    updateValue: (value: string | number | boolean | undefined, id: number) => UpdateCustomFieldValueDto | undefined
    updateValues: (arr: UseHook[]) => void
}

export function useUpdateCustomValues(customValues: CustomFieldValueModel[], sort?: 'asc' | 'desc'): UseUpdateCustomValuesReturn {

    const [valueDto, setValueDto] = useState<UseHook[]>([])

    useEffect(() => {
        setValueDto(
            customValues
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map(i => ({
                    ...i,
                    key: makeNumberId()
                }))
        )
    }, [customValues])

    const updateCustomFieldValue = (value: string | number | boolean | undefined, id: number): UpdateCustomFieldValueDto | undefined => {
        const fieldValue = valueDto.find(a => a.id === id)
        if (!fieldValue) return undefined
        const dto: UseHook = {
            ...fieldValue,
            value: value
        }
        setValueDto([
            ...valueDto
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map((i, index) => i.id === id ? dto : i)
        ])
        return dto
    }

    const updateValues = (arr: UseHook[]) => {
        setValueDto(arr)
    }

    return {
        values: valueDto,
        updateValue: updateCustomFieldValue,
        updateValues: updateValues
    }
}