import React, {FC} from 'react';
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import classes from "./orders.module.css";
import {prettyDateTime} from "@/utils/date-formatter";
import {shallow} from "zustand/shallow";
import {useOrdersStore} from "@/store/use-orders.store";
import {OrderModel} from "@/data/models/order.model";
import {FormatMoney} from "format-money-js";
import {FormatMoneyParse} from "format-money-js/src/format-money";
import LabelButton from "@/components/buttons/label-button/label-button";

interface OrderRowProps {
    order: OrderModel
}

const OrderRow: FC<OrderRowProps> = ({ order }) => {

    const {
        onShowPreview,
        onDelete,
        selectedOrders,
        updateOrdersSelection
    } = useOrdersStore(state => state, shallow)

    const amount = order.offer?.offerServiceTasks
        ?.map(i => i.price ?? 0)
        .reduce((sum, current) => sum + current, 0)

    console.log(order)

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

    return (
        <tr>

            <td height={70}>
                <MainCheckbox
                    selected={selectedOrders.find(i => i.id === order.id) !== undefined}
                    onUpdate={() => updateOrdersSelection(order)}
                />
            </td>

            <td>
                <LabelButton
                    onClick={() => onShowPreview(order)}
                    text={order.name ?? 'Нет имени'}
                />
            </td>

            <td>
                { prettyDateTime(order.createdAt) }
            </td>

            <td>
                { prettyDateTime(order.deadline) }
            </td>

            <td>
                { order.client?.name ?? 'Нет имени' }
            </td>

            <td>
                { `${parse.fullAmount} ${parse.symbol}` }
            </td>


        </tr>
    );
};

export default OrderRow;