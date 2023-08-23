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
            >
                { text ?? 'Нет информации' }
            </label>
        </>
    );
};

export default LabelButton;