import React, {FC, HTMLInputTypeAttribute, useEffect, useRef, useState} from 'react';
import classes from './text-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";

interface TextInputProps {
    value?: string
    placeholder?: string
    hint?: string
    type?: HTMLInputTypeAttribute
    isEditable?: boolean
    onUpdateValue?: (val?: string) => void
}

const TextInput: FC<TextInputProps> = ({
                                           value,
                                           onUpdateValue = () => {},
                                           placeholder = 'Введите текст',
                                           type,
                                           isEditable,
                                           hint
                                       }) => {

    const [innerValue, setInnerValue] = useState(value)
    const [focused, setFocus] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const isUnsavedEditable = value !== innerValue && isEditable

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
                    width={'100%'}
                    flexWrap={'nowrap'}
                    horizontalAlign={'flex-start'}
                >
                    <label
                        className={classes.hint}
                    >
                        { hint }
                    </label>

                    <input
                        ref={inputRef}
                        onFocus={() => setFocus(true)}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        onChange={e => setInnerValue(e.target.value ?? '')}
                        value={innerValue}
                        type={type}
                        className={classes.input}
                        placeholder={placeholder}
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

export default TextInput;