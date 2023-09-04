import React, {FC} from 'react';
import classes from './label-button.module.css'

interface HighlightedLabelProps {
    text?: string
    onClick?: () => void
}

const LabelButton: FC<HighlightedLabelProps> = ({ text, onClick }) => {
    return (
        <>
            <label
                className={classes.label}
                onClick={onClick}
                style={{color: text ? '#000' : '#d7d7d7'}}
            >
                { text ?? 'Не указано' }
            </label>
        </>
    );
};

export default LabelButton;