import React from 'react';
import MainTh from "@/components/main-th/main-th";
import {shallow} from "zustand/shallow";
import {useOrdersStore} from "@/store/use-orders.store";
import OrderRow from "@/pages-components/orders-page/order-row";
import classes from "./orders.module.css";

const OrdersTable = () => {

    const {
        orders
    } = useOrdersStore(state => state, shallow)

    return (
        <table>
            <thead>
            <tr>
                <MainTh title={''}/>
                <MainTh title={'Заказ'}/>
                <MainTh title={'Создано'}/>
                <MainTh title={'Дедлайн'}/>
                <MainTh title={'Клиент'}/>
                <MainTh title={'Сумма'}/>
            </tr>
            </thead>

            <tbody>
            {
                orders.map(i => <OrderRow key={i.id} order={i}/>)
            }
            </tbody>
        </table>
    );
};

export default OrdersTable;