import React, {FC} from 'react';
import classes from './icon-button.module.css'


export enum IconButtonType {
    DESTROY,
    REFRESH,
    EDIT,
    CREATE,
    CONVERT
}

interface IconButtonProps {
    type?: IconButtonType
    isDisable?: boolean
    onClick?: () => void
}

const IconButton: FC<IconButtonProps> = ({ onClick, isDisable, type }) => {

    const renderIcon = () => {
        switch (type) {
            case IconButtonType.DESTROY:
                return <img src='/icons/delete_icon.svg'/>
            case IconButtonType.REFRESH:
                return <img src='/icons/refresh_icon.svg'/>
            case IconButtonType.EDIT:
                return <img src='/icons/edit_icon.svg'/>
            case IconButtonType.CREATE:
                return <img src='/icons/create_icon.svg'/>
            case IconButtonType.CONVERT:
                return <img src='/icons/convert_icon.svg'/>
        }
    }

    return (
        <div>
            <button
                className={classes.root}
                onClick={onClick}
                disabled={isDisable}
                style={{ borderColor: type === IconButtonType.DESTROY ? '#EB5757' : '#4F3FDE'}}
            >
                { renderIcon() }
            </button>
        </div>
    );
};

export default IconButton;