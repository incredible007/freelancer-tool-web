import {useEffect, useState} from "react";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";
import {makeNumberId} from "@/utils/make-id";
import {ContextItemDto} from "@trcitw/stardev-uikit-lib";
import {CustomEnumModel} from "@/data/models/custom-enum.model";

interface UseHook extends UpdateCustomFieldValueDto {
    key: number | string
}

interface UseUpdateCustomValuesReturn<T extends ContextItemDto> {
    values: UseHook[]
    updateValue: (value: string | number | boolean | undefined | Date | T[] | object[], id: number) => UpdateCustomFieldValueDto | undefined
    updateValues: (arr: UseHook[]) => void
}

export function useUpdateCustomValues<T extends ContextItemDto>(customValues: CustomFieldValueModel[], sort?: 'asc' | 'desc'): UseUpdateCustomValuesReturn<T> {

    const [valueDto, setValueDto] = useState<UseHook[]>([])

    useEffect(() => {
        setValueDto(
            customValues
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map(i => ({
                    ...i,
                    key: makeNumberId(),
                    customEnums:  (i.customFieldTemplate?.customEnums ?? i.customEnums)?.map(m => ({...m, text: m.name})),
                    selectedEnumValues: typeof i.value === "object" ? i.value as CustomEnumModel[] : []
                }))
        )
    }, [customValues])

    const updateCustomFieldValue = (value: string | number | boolean | undefined | Date | T[] | object[], id: number): UpdateCustomFieldValueDto | undefined => {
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