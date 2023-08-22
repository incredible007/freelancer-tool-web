import React, {useEffect, useState} from 'react';
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/offers-page/offers-page.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import IconInput from "@/components/inputs/icon-input/icon-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import LeadsTable from "@/pages-components/leads-page/leads-table";
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import OffersTable from "@/pages-components/offers-page/offers-table";
import CreateOffer from "@/pages-components/offers-page/create-offer/create-offer";
import UpdateOffer from "@/pages-components/offers-page/update-offer/update-offer";

const Offers = () => {

    const {
        isFetching,
        isLastBatch,
        isBatching,
        fetchOffers,
        messages,
        detachMessage,
        onCreate,
        onDelete,
        selectedOffers
    } = useOffersStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchOffers()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>

            <CreateOffer/>

            <UpdateOffer/>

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
                        Предложения
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по названию предложения'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedOffers.length > 0 &&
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
                                onClick={fetchOffers}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <label>
                                Загрузка...
                            </label>
                            :
                            <OffersTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Offers;