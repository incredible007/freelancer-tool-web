import React, {FC, HTMLInputTypeAttribute, useState} from 'react';
import classes from "@/components/inputs/text-input/text-input.module.css";
import VStack from "@/components/layouts/vstack/v-stack";

interface MultilineInputProps {
    value?: string
    height?: string | number
    placeholder?: string
    hint?: string
    onUpdateValue?: (val: string) => void
}

const MultilineInput: FC<MultilineInputProps> = ({
                                                     value,
                                                     height,
                                                     onUpdateValue = () => {},
                                                     placeholder = 'Введите текст',
                                                     hint
                                                 }) => {

    const [focused, setFocus] = useState(false)

    return (
        <div
            className={classes.wrapper}
            style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA', height }}
        >
            <VStack gap={4} flexWrap={'nowrap'} horizontalAlign={'flex-start'} height={'100%'}>
                <label
                    className={classes.hint}
                >
                    { hint }
                </label>

                <textarea
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    value={value}
                    onChange={e => onUpdateValue(e.target.value ?? '')}
                    className={classes.input}
                    placeholder={placeholder}
                />
            </VStack>
        </div>
    );
};

export default MultilineInput;