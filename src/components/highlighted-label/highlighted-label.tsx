import React, {FC} from 'react';
import classes from './highlighted-label.module.css'

interface HighlightedLabelProps {
    text?: string
}

const HighlightedLabel: FC<HighlightedLabelProps> = ({ text }) => {
    return (
        <>
            <label className={classes.label}>
                { text ?? 'Нет информации' }
            </label>
        </>
    );
};

export default HighlightedLabel;