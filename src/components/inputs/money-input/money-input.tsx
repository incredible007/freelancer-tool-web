import React, {FC, useEffect, useRef, useState} from 'react';
import classes from "./money-input.module.css";
import VStack from "@/components/layouts/vstack/v-stack";
import {NumericFormat} from "react-number-format";
import HStack from "@/components/layouts/hstack/h-stack";

interface MoneyInputProps {
    value?: number
    placeholder?: string
    hint?: string
    isEditable?: boolean
    onUpdateValue?: (val?: number) => void
}

const MoneyInput: FC<MoneyInputProps> = ({
                                             value,
                                             onUpdateValue = () => {},
                                             placeholder = 'Введите текст',
                                             isEditable,
                                             hint
                                         }) => {

    const [innerValue, setInnerValue] = useState<number>()
    const [focused, setFocus] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const isUnsavedEditable = value !== innerValue && isEditable

    // console.log('MoneyInput rerender')

    useEffect(() => {
        setInnerValue(value)
    }, [value])

    const onCancel = () => {
        setInnerValue(value)
    }

    const onSave = () => {
        if (value !== innerValue) {
            onUpdateValue(innerValue)
        }
        setFocus(false)
        inputRef?.current?.blur()
    }

    const handleBlur = () => {
        if (!isEditable) {
            onUpdateValue(innerValue)
        }
        setFocus(false)
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onSave()
        }
    }

    return (
        <div
            className={classes.wrapper}
            style={{ borderColor: focused ? '#4F3FDE' : isUnsavedEditable ? '#F2C94C' : '#E9E9EA'}}
        >
            <HStack
                width={'100%'}
                horizontalAlign={'space-between'}
                flexWrap={'nowrap'}
            >
                <VStack
                    gap={4}
                    flexWrap={'nowrap'}
                    horizontalAlign={'flex-start'}
                    width={'100%'}
                >
                    <label
                        className={classes.hint}
                    >
                        { hint }
                    </label>

                    <NumericFormat
                        getInputRef={inputRef}
                        onFocus={() => setFocus(true)}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        onValueChange={(values, sourceInfo) => setInnerValue(values.floatValue)}
                        // onValueChange={(values, sourceInfo) => console.log(values.floatValue)}
                        value={innerValue}
                        className={classes.input}
                        allowLeadingZeros
                        thousandSeparator='.'
                        decimalSeparator=','
                        suffix={' ₽'}
                        aria-placeholder={placeholder}
                        placeholder={placeholder}
                        // style={{fontSize, fontWeight}}
                    />
                </VStack>

                {
                    isUnsavedEditable &&
                    <HStack
                        gap={5}
                        flexWrap={'nowrap'}
                    >
                        <img
                            src='/icons/cancel_icon.svg'
                            onClick={onCancel}
                            className={classes.contextButton}
                        />

                        <img
                            src='/icons/save_icon.svg'
                            onClick={onSave}
                            className={classes.contextButton}
                        />
                    </HStack>
                }
            </HStack>
        </div>
    );
};

export default MoneyInput;