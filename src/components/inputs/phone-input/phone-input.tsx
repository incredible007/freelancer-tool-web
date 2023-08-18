import React, {FC, HTMLInputTypeAttribute, useState} from 'react';
import classes from './phone-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import {PatternFormat} from "react-number-format";

interface PhoneInputProps {
    value?: string
    placeholder?: string
    hint?: string
    onUpdateValue?: (val: string) => void
}

const PhoneInput: FC<PhoneInputProps> = ({
                        value,
                        onUpdateValue = () => {},
                        placeholder = '+7 (900) 000-00-00',
                        hint = 'Введите телефон'
                    }) => {

    const [focused, setFocus] = useState(false)

    return (
        <div
            className={classes.wrapper}
            style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
        >
            <VStack gap={4} flexWrap={'nowrap'} horizontalAlign={'flex-start'}>
                <label
                    className={classes.hint}
                >
                    { hint }
                </label>

                <PatternFormat
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    className={classes.input}
                    format='+# (###) ###-####'
                    value={value}
                    onValueChange={(values, sourceInfo) => onUpdateValue(`+${values.floatValue}`)}
                    placeholder={placeholder}
                />
            </VStack>
        </div>
    );
};

export default PhoneInput;