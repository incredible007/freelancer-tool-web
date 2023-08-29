import React, {FC} from 'react';
import classes from './main-checkbox.module.css'

interface MainCheckboxProps {
    selected: boolean
    onUpdate: (val: boolean) => void
}

const MainCheckbox: FC<MainCheckboxProps> = ({ selected, onUpdate }) => {

    return (
        <>
            <div
                className={selected ? classes.selected : classes.deselected}
                onClick={() => onUpdate(!selected)}
            >
                {
                    selected &&
                    <img src='/icons/check_arrow.svg'/>
                }
            </div>

        </>
    );
};

export default MainCheckbox;