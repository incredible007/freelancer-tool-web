import React, {FC} from 'react';
import classes from './fullscreen-modal.module.css'
import {motion, AnimatePresence} from "framer-motion";

interface FullscreenModalProps {
    isActive: boolean
    onDismiss?: () => void
    children: React.ReactNode
}

const FullscreenModal: FC<FullscreenModalProps> = ({ isActive, onDismiss = () => {}, children }) => {
    return (
        <AnimatePresence>
            {
                isActive &&
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, pointerEvents: isActive ? 'all' : 'none' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, type: 'tween' }}
                    className={ classes.container }
                    onClick={ (event) => onDismiss() }
                >
                    <div
                        className={classes.content}
                        onClick={(event) => event.stopPropagation()}
                    >
                        {children}
                    </div>
                </motion.div>
            }
        </AnimatePresence>
    );
};

export default FullscreenModal;