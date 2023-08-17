import React, {FC} from 'react';
import classes from './main-button.module.css'

interface MainButtonProps {
    title?: string
    isDisable?: boolean
    onClick?: () => void
}

const MainButton: FC<MainButtonProps> = ({ title, onClick = () => {}, isDisable }) => {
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

export default MainButton;