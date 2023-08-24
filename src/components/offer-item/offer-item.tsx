import React, {FC} from 'react';
import classes from './offer-item.module.css'
import {FormatMoney} from "format-money-js";
import {FormatMoneyParse} from "format-money-js/src/format-money";
import VStack from "@/components/layouts/vstack/v-stack";
import {prettyDateTime} from "@/utils/date-formatter";
import {OfferModel} from "@/data/models/offer.model";

interface OfferItemProps {
    offer: OfferModel
    onClick?: () => void
}

const OfferItem: FC<OfferItemProps> = ({ offer, onClick }) => {

    const amount = offer.offerServiceTasks
        ?.map(i => i.price ?? 0)
        .reduce((sum, current) => sum + current, 0)

    console.log(offer)

    const fm = new FormatMoney({
        decimals: 2
    })
    const moneyAmount = fm.from(
        amount ?? 0,
        {
            symbol: '₽',
            append: false
        },
        true
    )
    const parse: FormatMoneyParse | undefined = moneyAmount as FormatMoneyParse

    const timeAmount = offer.offerServiceTasks
        ?.map(i => i.timeAmountSec ?? 0)
        .reduce((sum, current) => sum + current, 0) ?? 0

    return (
        <div
            className={classes.wrapper}
            onClick={onClick}
        >
            <VStack
                gap={8}
                horizontalAlign={'flex-start'}
            >
                <label
                    className={classes.title}
                >
                    { offer.name }
                </label>
                <label
                    className={classes.caption}
                >
                    { `Создано ${ prettyDateTime(offer.createdAt) }` }
                </label>
                <label
                    className={classes.caption}
                >
                    { `Просмотрено 2 раза (последний ${ prettyDateTime(offer.createdAt) })` }
                </label>

            </VStack>

            <VStack
                gap={8}
                horizontalAlign={'flex-end'}
            >
                <label
                    className={classes.priceLabel}
                >
                    { `${parse.fullAmount} ${parse.symbol}` }
                </label>
                <label
                    className={classes.timeEstimationLabel}
                >
                    { `${timeAmount / 3600} трудочасов` }
                </label>
            </VStack>
        </div>
    );
};

export default OfferItem;