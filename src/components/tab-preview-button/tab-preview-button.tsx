import React, {FC} from 'react';
import classes from './tab-preview-button.module.css'
import HStack from "@/components/layouts/hstack/h-stack";

interface TabPreviewButtonProps {
    text?: string,
    count?: number
    isSelected?: boolean,
    onClick?: () => void
}

const TabPreviewButton: FC<TabPreviewButtonProps> = ({ text, count = 0, isSelected , onClick }) => {

    return (
        <div
            className={classes.offerTab}
            onClick={onClick}
            style={{
                backgroundColor: isSelected ? '#F2F2F2' : undefined,
                color: isSelected ? '#000000' : '#BDBDBD'
            }}
        >
            <HStack
                gap={count > 0 ? 10 : 0}
                height={'100%'}
                width={'100%'}
                verticalAlign={'center'}
            >

                { text }

                {
                    count > 0 ?
                        <div
                            className={classes.offerTabCircle}
                        >
                            { count }
                        </div>
                        :
                        <div
                            style={{ height: 30 }}
                        />
                }
            </HStack>
        </div>
    );
};

export default TabPreviewButton;