import React, {FC} from 'react'
import {makeId} from "@/utils/make-id";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";
import {FieldTypes} from "@/data/enums/field-types";
import Link from "next/link";
import {CustomEnumModel} from "@/data/models/custom-enum.model";
import {prettyDateTime} from "@/utils/date-formatter";

interface TemplateTdProps {
    fieldValue?: CustomFieldValueModel
}

const TemplateTd: FC<TemplateTdProps> = ({ fieldValue }) => {

    const renderField = () => {
        switch (fieldValue?.fieldType) {
            case FieldTypes.LINE_STRING:
                return fieldValue?.value === '' ? 'Нет значения' : fieldValue?.value
            case FieldTypes.PHONE:
                return fieldValue?.value === '' ? 'Нет значения' : fieldValue?.value
            case FieldTypes.MULTILINE_STRING:
                return fieldValue?.value === '' ? 'Нет значения' : fieldValue?.value
            case FieldTypes.LINK:
                return <Link href={`${fieldValue?.value}`}/>
            case FieldTypes.ENUM_TYPE:
                return (fieldValue?.value as CustomEnumModel[])?.map(i => i.name ?? 'Нет значения')
            case FieldTypes.DATE_TYPE:
                return prettyDateTime(fieldValue?.value as Date)
            default:
                return fieldValue?.value === '' ? 'Нет значения' : fieldValue?.value
        }
    }

    return (
        <td
            key={makeId()}
        >
            {
                `${renderField()}`
            }
        </td>
    )
}

export default TemplateTd