import React, {FC, HTMLInputTypeAttribute, useState} from 'react';
import classes from './text-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";

interface TextInputProps {
    value?: string
    placeholder?: string
    hint?: string
    type?: HTMLInputTypeAttribute
    onUpdateValue?: (val: string) => void
}

const TextInput: FC<TextInputProps> = ({
                                           value,
                                           onUpdateValue = () => {},
                                           placeholder = 'Введите текст',
                                           type,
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

                <input
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    type={type}
                    value={value}
                    onChange={e => onUpdateValue(e.target.value ?? '')}
                    className={classes.input}
                    placeholder={placeholder}
                />
            </VStack>
        </div>
    );
};

export default TextInput;