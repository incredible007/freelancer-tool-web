import React, {FC, useState} from 'react';
import classes from './number-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import {NumericFormat} from "react-number-format";

interface NumberInputProps {
    value?: number
    placeholder?: string
    hint?: string
    onUpdate?: (val: number) => void
}

const NumberInput: FC<NumberInputProps> = ({
                                               value,
                                               onUpdate = () => {},
                                               placeholder = 'Введите число',
                                               hint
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

                <NumericFormat
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    className={classes.input}
                    allowLeadingZeros
                    decimalSeparator='.'
                    value={value}
                    aria-placeholder={placeholder}
                    placeholder={placeholder}
                    // style={{fontSize, fontWeight}}
                    onValueChange={(values, sourceInfo) => onUpdate(Number(values.formattedValue ?? 0))}
                />
            </VStack>
        </div>
    );
};

export default NumberInput;