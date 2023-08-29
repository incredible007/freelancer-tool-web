import React, {EventHandler, FC, HTMLInputTypeAttribute, KeyboardEventHandler, useEffect, useState} from 'react';
import classes from './append-input.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";

interface AppendInputProps {
    value?: string
    placeholder?: string
    onAppend?: (val: string) => void
}

const AppendInput: FC<AppendInputProps> = ({
                                               value,
                                               onAppend = () => {},
                                               placeholder = 'Введите текст',
                                           }) => {

    const [text, setText] = useState<string>('')
    const [focused, setFocus] = useState(false)

    useEffect(() => {
        setText(value ?? '')
    }, [value])

    const updateClicked = () => {
        if (text === '') return
        onAppend(text)
        setText('')
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            updateClicked()
        }
    };

    return (
        <>
            <div
                className={classes.wrapper}
                style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
            >
                <HStack
                    gap={4}
                    flexWrap={'nowrap'}
                    horizontalAlign={'space-between'}
                    width={'100%'}
                >
                    <input
                        onFocus={() => setFocus(true)}
                        onBlur={() => setFocus(false)}
                        value={text}
                        onChange={e => setText(e.target.value ?? '')}
                        className={classes.input}
                        placeholder={placeholder}
                        onKeyDown={handleKeyDown}
                    />

                    <img
                        src='/icons/append_icon.svg'
                        onClick={updateClicked}
                        className={classes.appendIcon}
                    />
                </HStack>
            </div>
        </>
    );
};

export default AppendInput;