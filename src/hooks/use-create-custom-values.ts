import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";
import {useEffect, useState} from "react";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {makeNumberId} from "@/utils/make-id";

interface UseHook extends CreateCustomFieldValueDto {
    key: number | string
}

interface UseFieldTemplateReturn {
    values: UseHook[]
    updateValue: (value: string | number | boolean | undefined, fieldIndex: number, order?: number) => void
    updateValues: (arr: UseHook[]) => void
}

export function useCreateCustomValues(fieldTemplates: CustomFieldTemplateModel[], sort?: 'asc' | 'desc'): UseFieldTemplateReturn {

    const [values, setValues] = useState<UseHook[]>([])

    useEffect(() => {
        setValues(
            fieldTemplates
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
                .map(i => ({
                    ...i,
                    key: makeNumberId(),
                    value: '',
                    customFieldTemplateId: i.id
                }))
        )
    }, [fieldTemplates])

    const updateValue = (value: string | number | boolean | undefined, fieldIndex: number) => {
        const findVal = values.at(fieldIndex)
        if (!findVal) return
        const dto: UseHook = {
            ...findVal,
            value: value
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