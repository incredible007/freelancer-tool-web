import React, {FC, HTMLInputTypeAttribute, useEffect, useRef, useState} from 'react';
import classes from "./multiline-input.module.css";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";

interface MultilineInputProps {
    value?: string
    height?: string | number
    placeholder?: string
    hint?: string
    isEditable?: boolean
    onUpdateValue?: (val?: string) => void
}

const MultilineInput: FC<MultilineInputProps> = ({
                                                     value,
                                                     height,
                                                     onUpdateValue = () => {},
                                                     placeholder = 'Введите текст',
                                                     isEditable,
                                                     hint
                                                 }) => {

    const [innerValue, setInnerValue] = useState(value)
    const [focused, setFocus] = useState(false)
    const inputRef = useRef<HTMLTextAreaElement>(null)

    const isUnsaved = value !== innerValue

    console.log('================')
    console.log(innerValue)
    console.log('================')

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

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter') {
            onSave()
        }
    }

    return (
        <div
            className={classes.wrapper}
            style={{ borderColor: focused ? '#4F3FDE' : isUnsaved ? '#F2C94C' : '#E9E9EA'}}
        >
            <VStack
                gap={4}
                flexWrap={'nowrap'}
                horizontalAlign={'flex-start'}
                height={'100%'}
                width={'100%'}
            >
                <HStack
                    width={'100%'}
                    horizontalAlign={'space-between'}
                    flexWrap={'nowrap'}
                    minHeight={24}
                >
                    <label
                        className={classes.hint}
                    >
                        { hint }
                    </label>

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

                <textarea
                    ref={inputRef}
                    style={{ height }}
                    onFocus={() => setFocus(true)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                    onChange={e => setInnerValue(e.target.value ?? '')}
                    value={innerValue}
                    className={classes.input}
                    placeholder={placeholder}
                />
            </VStack>
        </div>
    );
};

export default MultilineInput;