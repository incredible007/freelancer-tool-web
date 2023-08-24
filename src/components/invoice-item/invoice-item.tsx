import React, {FC} from 'react';
import classes from './invoice-item.module.css'
import {InvoiceModel} from "@/data/models/invoice.model";
import VStack from "@/components/layouts/vstack/v-stack";
import {prettyDateTime} from "@/utils/date-formatter";
import {FormatMoney} from "format-money-js";
import {FormatMoneyParse} from "format-money-js/src/format-money";

interface InvoiceItemProps {
    invoice: InvoiceModel
    onClick?: () => void
}

const InvoiceItem: FC<InvoiceItemProps> = ({ invoice, onClick }) => {

    const fm = new FormatMoney({
        decimals: 2
    })
    const moneyAmount = fm.from(
        invoice.amount ?? 0,
        {
            symbol: '₽',
            append: false
        },
        true
    )
    const parse: FormatMoneyParse | undefined = moneyAmount as FormatMoneyParse

    const timeAmount = invoice.invoiceServices
        ?.map(i => i.timeAmountSec ?? 0)
        .reduce((sum, current) => sum + current, 0) ?? 0

    return (
        <div
            className={classes.wrapper}
            onClick={onClick}
        >
            <VStack
                gap={8}
            >
                <label
                    className={classes.title}
                >
                    { invoice.description }
                </label>
                <label
                    className={classes.caption}
                >
                    { `Создано ${ prettyDateTime(invoice.createdAt) }` }
                </label>
                <label
                    className={classes.caption}
                >
                    { `Просмотрено 2 раза (последний ${ prettyDateTime(invoice.createdAt) })` }
                </label>

            </VStack>

            <VStack
                gap={8}
            >
                <label
                    className={classes.priceLabel}
                >
                    { `${parse.fullAmount} ${parse.symbol}` }
                </label>
                <label
                    className={classes.timeEstimationLabel}
                >
                    { `${timeAmount} трудочасов` }
                </label>
            </VStack>
        </div>
    );
};

export default InvoiceItem;