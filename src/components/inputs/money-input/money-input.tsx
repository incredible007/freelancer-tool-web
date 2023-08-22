import React, {FC, useState} from 'react';
import classes from "./money-input.module.css";
import VStack from "@/components/layouts/vstack/v-stack";
import {NumericFormat} from "react-number-format";

interface MoneyInputProps {
    value?: number
    placeholder?: string
    hint?: string
    onUpdateValue?: (val: number) => void
}

const MoneyInput: FC<MoneyInputProps> = ({
                        value,
                        onUpdateValue = () => {},
                        placeholder = 'Введите текст',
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
                    thousandSeparator='.'
                    decimalSeparator=','
                    value={value}
                    suffix={' ₽'}
                    aria-placeholder={placeholder}
                    placeholder={placeholder}
                    // style={{fontSize, fontWeight}}
                    onValueChange={(values, sourceInfo) => onUpdateValue(Number(values.formattedValue))}
                />
            </VStack>
        </div>
    );
};

export default MoneyInput;