import React, {useState} from 'react';
import classes from './offer-preview.module.css'
import {localizedOfferTabs, OfferTabs} from "@/common/offer-preview/offer-tabs";
import HStack from "@/components/layouts/hstack/h-stack";
import TabPreviewButton from "@/components/tab-preview-button/tab-preview-button";
import VStack from "@/components/layouts/vstack/v-stack";
import {prettyDateTime} from "@/utils/date-formatter";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import {useOfferPreviewStore} from "@/store/use-offer-preview.store";
import {shallow} from "zustand/shallow";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import MainLoader from "@/components/main-loader/main-loader";
import CreateTaskModal from "@/common/lead-preview/create-task-modal";
import Info from "@/common/offer-preview/tabs/info/info";

const OfferPreview = () => {

    const {
        offer,
        messages,
        detachMessage,
        isPreviewModalActive,
        dismissPreview,
        fetchOfferModel,
        isFetching
    } = useOfferPreviewStore(state => state, shallow)

    const [currTab, setTab] = useState<OfferTabs>(OfferTabs.INFO)

    const updateTab = (tab: string) => {
        setTab(tab as OfferTabs)
    }

    const renderContent = () => {
        switch (currTab) {
            case OfferTabs.FILES: return <></>
            case OfferTabs.INVOICES: return <></>
            case OfferTabs.TASKS: return <></>
            case OfferTabs.NOTES: return <></>
            case OfferTabs.INFO: return <Info/>
        }
    }

    const renderHeader = () => (
        <>
            <HStack gap={30}>

                <TabPreviewButton
                    text={localizedOfferTabs(OfferTabs.INFO)}
                    isSelected={OfferTabs.INFO === currTab}
                    onClick={() => updateTab(OfferTabs.INFO)}
                />

                <TabPreviewButton
                    text={localizedOfferTabs(OfferTabs.INVOICES)}
                    isSelected={OfferTabs.INVOICES === currTab}
                    count={offer?._count?.invoices}
                    onClick={() => updateTab(OfferTabs.INVOICES)}
                />

            </HStack>

            <HStack
                width={'100%'}
                flexWrap={'nowrap'}
                horizontalAlign={'space-between'}
                verticalAlign={'center'}
            >
                <VStack
                    gap={5}
                    horizontalAlign={'flex-start'}
                >
                    <label
                        className={classes.caption}
                    >
                        { `ID ${offer?.id} Создан ${prettyDateTime(offer?.createdAt)}` }
                    </label>
                    <label
                        className={classes.title}
                    >
                        { offer?.name ?? 'Без имени' }
                    </label>
                </VStack>

                <HStack
                    gap={10}
                >
                    <IconButton
                        type={IconButtonType.REFRESH}
                        onClick={fetchOfferModel}
                    />
                    <IconButton
                        type={IconButtonType.DESTROY}
                    />
                    <IconButton
                        type={IconButtonType.EMAIL}
                    />
                    <IconButton
                        type={IconButtonType.CREATE_TASK}
                        // onClick={onCreateTask}
                    />
                    <IconButton
                        type={IconButtonType.SMS}
                    />
                    <IconButton
                        type={IconButtonType.CONVERT}
                    />
                    <IconButton
                        type={IconButtonType.ETC}
                    />
                </HStack>
            </HStack>
        </>
    )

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

            <FullscreenModal
                isActive={isPreviewModalActive}
                onDismiss={dismissPreview}
            >
                <OverlayScrollbarsComponent
                    options={ { scrollbars: { autoHide: 'scroll' } } }
                    defer
                >
                    <VStack
                        width={'70vw'}
                        height={'95vh'}
                        gap={40}
                        padding={40}
                        flexWrap={'nowrap'}
                    >
                        {
                            isFetching ?
                                <MainLoader/>
                                :
                                <>
                                    { renderHeader() }

                                    { renderContent() }
                                </>
                        }
                    </VStack>
                </OverlayScrollbarsComponent>
            </FullscreenModal>

            <CreateTaskModal/>
        </>
    );
};

export default OfferPreview;