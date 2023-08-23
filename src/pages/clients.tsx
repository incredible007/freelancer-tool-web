import React, {useEffect, useState} from 'react';
import {shallow} from "zustand/shallow";
import {useClientsStore} from "@/store/use-clients.store";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/clients-page/clients-page.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import IconInput from "@/components/inputs/icon-input/icon-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import ClientsTable from "@/pages-components/clients-page/clients-table";
import CreateClient from "@/pages-components/clients-page/create-client";
import ClientPreview from "@/pages-components/clients-page/client-preview";

const Clients = () => {

    const {
        isFetching,
        isLastBatch,
        isBatching,
        fetchClients,
        messages,
        detachMessage,
        onCreate,
        onDelete,
        selectedClients
    } = useClientsStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchClients()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>
            <CreateClient/>

            <ClientPreview/>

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
                        Клиенты
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по имени клиента'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedClients.length > 0 &&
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
                                onClick={fetchClients}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <label>
                                Загрузка...
                            </label>
                            :
                            <ClientsTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Clients;