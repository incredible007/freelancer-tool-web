import React, {FC} from 'react';
import classes from './comment.module.css'
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import {prettyDateTime} from "@/utils/date-formatter";

interface CommentProps {
    text?: string
    createdAt?: Date
}

const Comment: FC<CommentProps> = ({ text, createdAt }) => {
    return (
        <div
            className={classes.wrapper}
        >
            <VStack width={'100%'} horizontalAlign={'flex-end'}>
                <HStack width={'100%'}  flexWrap={'nowrap'} gap={5} verticalAlign={'center'}>
                    <img src='/icons/comment_icon.svg'/>
                    <label className={classes.text}>
                        { text }
                    </label>
                </HStack>
                <label className={classes.createdAtLabel}>
                    { prettyDateTime(createdAt) }
                </label>
            </VStack>
        </div>
    );
};

export default Comment;