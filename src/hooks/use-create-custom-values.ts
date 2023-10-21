import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";
import {useEffect, useState} from "react";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {makeNumberId} from "@/utils/make-id";
import {ContextItemDto} from "@trcitw/stardev-uikit-lib";
import {CustomEnumModel} from "@/data/models/custom-enum.model";

interface UseHook extends CreateCustomFieldValueDto {
    key: number | string
}

interface UseFieldTemplateReturn<T extends ContextItemDto> {
    values: UseHook[]
    updateValue: (value: string | number | boolean | undefined | Date | T[] | object[], fieldIndex: number, order?: number) => void
    updateValues: (arr: UseHook[]) => void
}

export function useCreateCustomValues<T extends ContextItemDto>(fieldTemplates: CustomFieldTemplateModel[], sort?: 'asc' | 'desc'): UseFieldTemplateReturn<T> {

    const [values, setValues] = useState<UseHook[]>([])

    useEffect(() => {
        setValues(
            fieldTemplates
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map(i => ({
                    ...i,
                    key: makeNumberId(),
                    value: '',
                    customFieldTemplateId: i.id,
                    customEnums: i.customEnums?.map(m => ({...m, text: m.name})),
                    selectedEnumValues: []
                }))
        )
    }, [fieldTemplates])

    const updateValue = (value: string | number | boolean | undefined | Date | T[] | object[], fieldIndex: number) => {
        const findVal = values.at(fieldIndex)
        if (!findVal) return
        const dto: UseHook = {
            ...findVal,
            value: value,
            selectedEnumValues: value as CustomEnumModel[]
        }
        setValues(
            values
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map((i, index) => index === fieldIndex ? dto : i)
        )
    }

    const updateValues = (arr: UseHook[]) => {
        const update = arr.map((i, index) => ({
            ...i,
            order: index + 1
        }))
        setValues(update)
    }

    return {
        values: values,
        updateValue: updateValue,
        updateValues: updateValues
    }
}