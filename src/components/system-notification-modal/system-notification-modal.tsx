import React, {FC, useEffect} from 'react';
import classes from './system-notification-modal.module.css'
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import { motion } from 'framer-motion'
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";

interface SystemNotificationModalProps {
    notification: SystemNotificationDto
    onDetach: (id: SystemNotificationDto) => void
}

const SystemNotificationModal: FC<SystemNotificationModalProps> = ({ notification, onDetach }) => {

    useEffect(() => {
        setTimeout(() => {
            onDetach(notification)
        }, 3_000)
    }, [notification])

    const labelStyles = {
        fontWeight: 600,
        fontSize: 14,
        color: notification.type === SystemNotificationTypes.SUCCESS ? '#6AC763' : '#EB5757',
        margin: 0,
        padding: 0
    }

    return (
        <>
            <motion.div
                className={classes.root}
                initial={{y: '-100%'}} 
                animate={{y: '0%'}}
                transition={{duration: 0.4, type: 'spring'}}
                exit={{y: '-100%'}}
            >

                <motion.div
                    className={notification.type === SystemNotificationTypes.SUCCESS ? classes.wrapperSuccess : classes.wrapperFail}
                    onClick={() => onDetach(notification)}
                    drag
                    dragConstraints={{ top: 0 , left: 0, bottom: 0, right: 0}}
                >
                    <div>
                        <label style={labelStyles}>
                            {
                                (notification.message === undefined || notification.message === '') ?
                                    notification.type === SystemNotificationTypes.SUCCESS ? 'Операция успешно выполнена' : 'Операция не выполнена'
                                    :
                                    notification.message
                            }
                        </label>
                    </div>
                </motion.div>
            </motion.div>

        </>
    );
};

export default SystemNotificationModal;