import React, {FC} from 'react';
import classes from './lead-preview.module.css'
import HStack from "@/components/layouts/hstack/h-stack";

interface LeadTabProps {
    text?: string,
    count?: number
    isSelected?: boolean,
    onClick?: () => void
}

const LeadTab: FC<LeadTabProps> = ({ text, count = 0, isSelected , onClick }) => {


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
                gap={10}
                height={'100%'}
                width={'100%'}
                verticalAlign={'center'}
            >

                { text }

                {
                    count > 0 &&
                    <div
                        className={classes.offerTabCircle}
                    >
                        { count }
                    </div>
                }
            </HStack>
        </div>
    );
};

export default LeadTab;