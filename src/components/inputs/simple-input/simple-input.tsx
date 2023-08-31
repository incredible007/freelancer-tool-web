import React, {FC, HTMLInputTypeAttribute} from 'react';
import classes from './simple-input.module.css'

interface SimpleInputProps {
    value?: string | number
    placeholder?: string
    fontSize?: string | number
    fontWeight?: string | number
    type?: HTMLInputTypeAttribute
    onUpdate?: (val?: string) => void
}

const SimpleInput: FC<SimpleInputProps> = ({
                                               value,
                                               onUpdate = () => {},
                                               placeholder = 'Введите значение',
                                               fontSize,
                                               fontWeight,
                                               type
}) => {
    return (
        <>
            <input
                className={classes.input}
                value={value}
                placeholder={placeholder}
                type={type}
                style={{fontSize, fontWeight}}
                onChange={e => onUpdate(e.target.value)}
            />
        </>
    );
};

export default SimpleInput;