import React, {FC} from 'react';
import {FieldTypes} from "@/data/enums/field-types";
import {Input, LinkInput, MultilineInput} from "@trcitw/stardev-uikit-lib";
import PhoneInput from "@/components/inputs/phone-input/phone-input";

interface TemplateFieldProps {
    type?: FieldTypes
    hint?: string
    isEditable?: boolean
    value?: string | number | boolean | object
    onUpdate: (value: string | number | boolean) => void
}

const TemplateField: FC<TemplateFieldProps> = ({ type, value, onUpdate, hint, isEditable }) => {

    const onValidateValue = (value?: string | number | boolean) => {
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