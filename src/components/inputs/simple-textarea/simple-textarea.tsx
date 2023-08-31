import React, {FC, HTMLInputTypeAttribute, useEffect, useRef, useState} from 'react';
import classes from './simple-textarea.module.css'

interface SimpleInputProps {
    value?: string | number
    placeholder?: string
    fontSize?: string | number
    fontWeight?: string | number
    onUpdate?: (val?: string) => void
}

const SimpleTextarea: FC<SimpleInputProps> = ({
                                                  value,
                                                  onUpdate = () => {},
                                                  placeholder = 'Введите значение',
                                                  fontSize,
                                                  fontWeight
                                              }) => {

    const ref = useRef<HTMLTextAreaElement>(null)
    const [height, setHeight] = useState<number>()

    useEffect(() => {
        setHeight(ref?.current?.scrollHeight)
    }, [value, ref])

    return (
        <>
            <textarea
                ref={ref}
                className={classes.input}
                value={value}
                placeholder={placeholder}
                style={{fontSize, fontWeight, height}}
                onChange={e => onUpdate(e.target.value)}
            />
        </>
    );
};

export default SimpleTextarea;