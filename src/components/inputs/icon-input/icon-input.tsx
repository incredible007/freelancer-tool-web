import React, {FC} from 'react';
import classes from './icon-input.module.css'
import HStack from "@/components/layouts/hstack/h-stack";

interface IconInputProps {
    value?: string
    placeholder?: string
    onUpdateValue?: (val: string) => void
}

const IconInput: FC<IconInputProps> = ({ value, onUpdateValue = () => {}, placeholder = 'Поиск....' }) => {
    return (
        <div
            className={classes.wrapper}
        >
            <HStack gap={20} flexWrap={'nowrap'}>
                <img src='/icons/search_icon.svg'/>

                <input
                    value={value}
                    onChange={e => onUpdateValue(e.target.value ?? '')}
                    className={classes.input}
                    placeholder={placeholder}
                />
            </HStack>
        </div>
    );
};

export default IconInput;