import React, {FC} from 'react';
import classes from "./small-button.module.css";

interface SmallButtonProps {
    title?: string
    isDisable?: boolean
    onClick?: () => void
}

const SmallButton: FC<SmallButtonProps> = ({ title, onClick = () => {}, isDisable }) => {
    return (
        <div>
            <button
                onClick={onClick}
                disabled={isDisable}
                className={isDisable ? classes.rootDisabled : classes.root}
            >
                { title }
            </button>
        </div>
    );
};

export default SmallButton;