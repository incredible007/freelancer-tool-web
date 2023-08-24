import React, {FC} from 'react';
import classes from './comment.module.css'
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import {prettyDateTime} from "@/utils/date-formatter";
import { motion } from 'framer-motion'

interface CommentProps {
    text?: string
    createdAt?: Date
}

const Comment: FC<CommentProps> = ({ text, createdAt }) => {
    return (
        <motion.div
            className={classes.wrapper}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{duration: 0.6, type: 'spring'}}
            exit={{ opacity: 0, y: '-100%'}}
        >
            <VStack width={'100%'} horizontalAlign={'flex-end'}>
                <HStack width={'100%'}  flexWrap={'nowrap'} gap={5} verticalAlign={'center'}>
                    <img src='/icons/comment_icon.svg'/>
                    <p className={classes.text}>
                        { text }
                    </p>
                </HStack>
                <label className={classes.createdAtLabel}>
                    { prettyDateTime(createdAt) }
                </label>
            </VStack>
        </motion.div>
    );
};

export default Comment;