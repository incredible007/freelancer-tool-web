import React, {FC} from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import SmallButton from "@/components/buttons/small-button/small-button";
import classes from './empty-invoices.module.css'

interface EmptyInvoicesProps {
    onClick?: () => void
}

const EmptyInvoices: FC<EmptyInvoicesProps> = ({ onClick }) => {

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
                { 'Пока нет счетов' }
            </label>

            <SmallButton
                title={'Добавить счет'}
                onClick={onClick}
            />
        </VStack>
    );
};

export default EmptyInvoices;