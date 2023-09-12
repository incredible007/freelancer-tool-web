import React, {useEffect, useState} from 'react';
import {shallow} from "zustand/shallow";
import {useInvoicesStore} from "@/store/use-invoices.store";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/invoices-page/invoice-page.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import IconInput from "@/components/inputs/icon-input/icon-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import MainLoader from "@/components/main-loader/main-loader";
import InvoicesTable from "@/pages-components/invoices-page/invoices-table";
import CreateInvoiceModal from "@/components/create-invoice-modal/create-invoice-modal";

const Invoices = () => {

    const {
        isFetching,
        isLastBatch,
        isBatching,
        fetchInvoices,
        messages,
        detachMessage,
        onCreate,
        onDelete,
        selectedInvoices,
        isCreateModelActive,
        dismissCreate,
        createInvoice
    } = useInvoicesStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchInvoices()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>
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

            <CreateInvoiceModal
                isActive={isCreateModelActive}
                onCreate={createInvoice}
                onDismiss={dismissCreate}
            />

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
                        className={classes.createTitle}
                    >
                        Счета
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по имени счета'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedInvoices.length > 0 &&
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
                                onClick={fetchInvoices}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <MainLoader/>
                            :
                            <InvoicesTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Invoices;