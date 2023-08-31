import React, {FC, useEffect, useRef, useState} from 'react';
import classes from './number-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import {NumericFormat} from "react-number-format";
import HStack from "@/components/layouts/hstack/h-stack";

interface NumberInputProps {
    value?: number
    placeholder?: string
    hint?: string
    isEditable?: boolean
    onUpdate?: (val?: number) => void
}

const NumberInput: FC<NumberInputProps> = ({
                                               value,
                                               onUpdate = () => {},
                                               placeholder = 'Введите число',
                                               isEditable,
                                               hint
                                           }) => {

    const [innerValue, setInnerValue] = useState<number>()
    const [focused, setFocus] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const isUnsaved = value !== innerValue

    useEffect(() => {
        setInnerValue(value)
    }, [value])

    const onCancel = () => {
        setInnerValue(value)
    }

    const onSave = () => {
        if (value !== innerValue) {
            onUpdate(innerValue)
        }
        setFocus(false)
        inputRef?.current?.blur()
    }

    const handleBlur = () => {
        if (!isEditable) {
            onUpdate(innerValue)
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
            style={{ borderColor: focused ? '#4F3FDE' : isUnsaved ? '#F2C94C' : '#E9E9EA'}}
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
                        onValueChange={(values, sourceInfo) => setInnerValue(Number(values.formattedValue ?? 0))}
                        value={innerValue}
                        className={classes.input}
                        allowLeadingZeros
                        decimalSeparator='.'
                        aria-placeholder={placeholder}
                        placeholder={placeholder}
                        // style={{fontSize, fontWeight}}
                    />
                </VStack>

                {
                    (isEditable && isUnsaved) &&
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

export default NumberInput;