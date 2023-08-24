import React, {FC} from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/components/empty-invoices/empty-invoices.module.css";
import SmallButton from "@/components/buttons/small-button/small-button";

interface EmptyOfferProps {
    onClick?: () => void
}

const EmptyOffer: FC<EmptyOfferProps> = ({ onClick }) => {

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
                { 'Пока нет предложений' }
            </label>

            <SmallButton
                title={'Добавить предложение'}
                onClick={onClick}
            />
        </VStack>
    );
};

export default EmptyOffer;