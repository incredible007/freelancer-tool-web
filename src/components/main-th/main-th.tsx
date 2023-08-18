import React, {FC} from 'react';
import classes from './main-th.module.css'

interface MainTHProps {
    title: string,
    children?: React.ReactNode
}

const MainTh: FC<MainTHProps> = ({ title }) => {
    return (
        <th
            className={classes.root}
            align='left'
        >
            <label className={classes.headerTitle}>
                {title}
            </label>
        </th>
    );
};

export default MainTh;