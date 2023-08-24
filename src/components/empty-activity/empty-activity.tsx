import React from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/components/empty-invoices/empty-invoices.module.css";

const EmptyActivity = () => {

    return (
        <VStack
            width={'100%'}
            verticalAlign={'center'}
            horizontalAlign={'center'}
            gap={10}
            padding={25}
        >
            <img
                src='/icons/empty_activity_icon.svg'
            />

            <label
                className={classes.title}
            >
                { 'Пока нет активности' }
            </label>

        </VStack>
    );
};

export default EmptyActivity;