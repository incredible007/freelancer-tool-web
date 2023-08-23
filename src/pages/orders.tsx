import React, {useEffect, useState} from 'react';
import {useClientsStore} from "@/store/use-clients.store";
import {shallow} from "zustand/shallow";
import {useOrdersStore} from "@/store/use-orders.store";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/clients-page/clients-page.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import IconInput from "@/components/inputs/icon-input/icon-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import ClientsTable from "@/pages-components/clients-page/clients-table";
import OrdersTable from "@/pages-components/orders-page/orders-table";
import CreateOrder from "@/pages-components/orders-page/create-order";

const Orders = () => {

    const {
        isFetching,
        isLastBatch,
        isBatching,
        fetchOrders,
        messages,
        detachMessage,
        onCreate,
        onDelete,
        selectedOrders
    } = useOrdersStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchOrders()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>

            <CreateOrder/>

            <AnimatePresence>
                {
                    messages.map(i => (
                        <SystemNotificationModal
                            key={i.id}
                            notification={i}
                            onDetach={detachMessage}
                        />
                    ))
                }
            </AnimatePresence>

            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    padding={'30px 30px 30px 367px'}
                    gap={20}
                    height={'100vh'}
                    flexWrap={'nowrap'}
                >
                    <label
                        className={classes.title}
                    >
                        Заказы
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по названию заказа'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedOrders.length > 0 &&
                                <IconButton
                                    type={IconButtonType.DESTROY}
                                    onClick={onDelete}
                                />
                            }
                            <IconButton
                                type={IconButtonType.CREATE}
                                onClick={onCreate}
                            />
                            <IconButton
                                type={IconButtonType.REFRESH}
                                onClick={fetchOrders}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <label>
                                Загрузка...
                            </label>
                            :
                            <OrdersTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Orders;