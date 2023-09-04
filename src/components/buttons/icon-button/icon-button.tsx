import React, {FC} from 'react';
import classes from './icon-button.module.css'


export enum IconButtonType {
    DESTROY,
    REFRESH,
    EDIT,
    CREATE,
    CONVERT,
    EMAIL,
    ETC,
    SMS,
    CREATE_TASK
}

interface IconButtonProps {
    type?: IconButtonType
    isDisable?: boolean
    onClick?: () => void
}

const IconButton: FC<IconButtonProps> = ({
                                             onClick = () => {},
                                             isDisable,
                                             type
                                         }) => {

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
                return <img src='/icons/convert_to_client_icon.svg'/>
            case IconButtonType.EMAIL:
                return <img src='/icons/email_icon.svg'/>
            case IconButtonType.ETC:
                return <img src='/icons/etc_icon.svg'/>
            case IconButtonType.SMS:
                return <img src='/icons/sms_icon.svg'/>
            case IconButtonType.CREATE_TASK:
                return <img src='/icons/task_icon.svg'/>
        }
    }

    const onClickFunc = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        onClick()
    }

    return (
        <div>
            <button
                className={classes.root}
                onClick={onClickFunc}
                disabled={isDisable}
                style={{ borderColor: type === IconButtonType.DESTROY ? '#EB5757' : 'rgba(66, 99, 88, 0.20)'}}
            >
                { renderIcon() }
            </button>
        </div>
    );
};

export default IconButton;