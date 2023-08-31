import React, {FC, HTMLInputTypeAttribute, useEffect, useRef, useState} from 'react';
import classes from './phone-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import {PatternFormat} from "react-number-format";
import HStack from "@/components/layouts/hstack/h-stack";

interface PhoneInputProps {
    value?: string
    placeholder?: string
    hint?: string
    isEditable?: boolean
    onUpdateValue?: (val: string) => void
}

const PhoneInput: FC<PhoneInputProps> = ({
                                             value,
                                             onUpdateValue = () => {},
                                             placeholder = '+7 (900) 000-00-00',
                                             hint = 'Введите телефон',
                                             isEditable,
                                         }) => {

    const [innerValue, setInnerValue] = useState(value ?? '')
    const [focused, setFocus] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const isUnsaved = value !== innerValue

    useEffect(() => {
        setInnerValue(value ?? '')
    }, [value])

    const onCancel = () => {
        setInnerValue(value ?? '')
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

                    <PatternFormat
                        // ref={inputRef}
                        getInputRef={inputRef}
                        onFocus={() => setFocus(true)}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        // onChange={e => setInnerValue(e.target.value ?? '')}
                        value={innerValue}
                        className={classes.input}
                        format='+# (###) ###-####'
                        onValueChange={(values, sourceInfo) => setInnerValue(`+${values.floatValue}`)}
                        placeholder={placeholder}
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

export default PhoneInput;