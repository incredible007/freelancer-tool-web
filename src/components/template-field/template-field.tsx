import React, {FC} from 'react';
import {FieldTypes} from "@/data/enums/field-types";
import {Input, LinkInput, MultilineInput, ContextMultiSelect, ContextItemDto, DateInput } from "@trcitw/stardev-uikit-lib";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import "react-day-picker/dist/style.css"
import {CreateCustomFieldValueDto} from "@/data/dto/custom-field-values/create-custom-field-value.dto";

interface TemplateFieldProps<T extends ContextItemDto> {
    type?: FieldTypes
    hint?: string
    isEditable?: boolean
    value?: string | number | boolean | object
    enumValues?: T[]
    selectedEnumValues?: T[]
    contextZIndex?: number
    isEnumSingleSelect?: boolean
    onUpdate: (value: string | number | boolean | T[] | Date) => void
}

const TemplateField = <T extends ContextItemDto>({
                                                     type,
                                                     value,
                                                     onUpdate,
                                                     hint,
                                                     enumValues,
                                                     contextZIndex,
                                                     selectedEnumValues,
                                                     isEnumSingleSelect,
                                                     isEditable
                                                 }: TemplateFieldProps<T>) => {

    const onValidateValue = (value?: string | number | boolean | T[] | Date) => {
        if (value === undefined) return
        onUpdate(value)
    }

    const renderField = () => {
        switch (type) {
            case FieldTypes.LINE_STRING:
                return (
                    <Input
                        hint={hint}
                        value={`${value}`}
                        isEditable={isEditable}
                        onUpdate={onValidateValue}
                    />
                )
            case FieldTypes.PHONE:
                return (
                    <PhoneInput
                        value={`${value}`}
                        isEditable={isEditable}
                        onUpdateValue={onValidateValue}
                    />
                )
            case FieldTypes.MULTILINE_STRING:
                return (
                    <MultilineInput
                        hint={hint}
                        value={`${value}`}
                        isEditable={isEditable}
                        onUpdate={onValidateValue}
                    />
                )
            case FieldTypes.LINK:
                return (
                    <LinkInput
                        hint={hint}
                        value={`${value}`}
                        isEditable={isEditable}
                        onUpdate={onValidateValue}
                    />
                )
            case FieldTypes.ENUM_TYPE:
                return (
                    <ContextMultiSelect
                        hint={hint}
                        values={enumValues}
                        selected={selectedEnumValues}
                        isEditable={isEditable}
                        contextZIndex={contextZIndex}
                        isSingleSelect={isEnumSingleSelect}
                        onUpdateSelected={onValidateValue}
                    />
                )
            case FieldTypes.DATE_TYPE:
                return (
                    <DateInput
                        hint={hint}
                        value={typeof value === "string" ? new Date(value) : undefined}
                        contextZIndex={contextZIndex}
                        isEditable={isEditable}
                        onUpdate={onValidateValue}
                    />
                )
            default:
                return (
                    <Input
                        hint={hint}
                        value={`${value}`}
                        isEditable={isEditable}
                        onUpdate={onValidateValue}
                    />
                )
        }
    }

    return (
        <>
            {
                renderField()
            }
        </>
    );
};

export default TemplateField;