import React, {useState} from 'react';
import {useLeadPreviewStore} from "@/store/use-lead-preview.store";
import {shallow} from "zustand/shallow";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import VStack from "@/components/layouts/vstack/v-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import HStack from "@/components/layouts/hstack/h-stack";
import {LeadTabs, localizedLeadTabs} from "@/common/lead-preview/lead-tabs";
import Info from "@/common/lead-preview/tabs/info/info";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {prettyDateTime} from "@/utils/date-formatter";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import classes from './lead-preview.module.css'
import MainLoader from "@/components/main-loader/main-loader";
import Invoices from "@/common/lead-preview/tabs/invoices/invoices";
import Offers from "@/common/lead-preview/tabs/offers/offers";
import TabPreviewButton from "@/components/tab-preview-button/tab-preview-button";
import CreateTaskModal from "@/components/create-task-modal/create-task-modal";
import CreateOfferModal from "@/components/create-offer-modal/create-offer-modal";
import CreateInvoiceModal from "@/components/create-invoice-modal/create-invoice-modal";

const LeadPreview = () => {

    const {
        isPreviewModalActive,
        dismissPreview,
        messages,
        detachMessage,
        lead,
        isFetching,
        fetchLeadModel,
        onCreateTask,
        isCreateTaskActive,
        dismissCreateTask,
        createTask,
        isCreateOfferModalActive,
        dismissCreateOffer,
        createOffer,
        isCreateInvoiceModalActive,
        dismissCreateInvoice,
        createInvoice
    } = useLeadPreviewStore(state => state, shallow)

    const [currTab, setTab] = useState<LeadTabs>(LeadTabs.INFO)

    const updateTab = (tab: string) => {
        setTab(tab as LeadTabs)
    }

    const renderContent = () => {
        switch (currTab) {
            case LeadTabs.FILES: return <></>
            case LeadTabs.INVOICES: return <Invoices/>
            case LeadTabs.OFFERS: return <Offers/>
            case LeadTabs.TASKS: return <></>
            case LeadTabs.NOTES: return <></>
            case LeadTabs.INFO: return <Info/>
        }
    }

    const renderHeader = () => (
        <>
            <HStack gap={30}>

                <TabPreviewButton
                    text={localizedLeadTabs(LeadTabs.INFO)}
                    isSelected={LeadTabs.INFO === currTab}
                    onClick={() => updateTab(LeadTabs.INFO)}
                />

                <TabPreviewButton
                    text={localizedLeadTabs(LeadTabs.INVOICES)}
                    isSelected={LeadTabs.INVOICES === currTab}
                    count={lead?._count?.invoices}
                    onClick={() => updateTab(LeadTabs.INVOICES)}
                />

                <TabPreviewButton
                    text={localizedLeadTabs(LeadTabs.OFFERS)}
                    isSelected={LeadTabs.OFFERS === currTab}
                    count={lead?._count?.offers}
                    onClick={() => updateTab(LeadTabs.OFFERS)}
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
                        { `ID ${lead?.id} Создан ${prettyDateTime(lead?.createdAt)}` }
                    </label>
                    <label
                        className={classes.title}
                    >
                        { lead?.name ?? 'Без имени' }
                    </label>
                </VStack>

                <HStack
                    gap={10}
                >
                    <IconButton
                        type={IconButtonType.REFRESH}
                        onClick={fetchLeadModel}
                    />
                    <IconButton
                        type={IconButtonType.DESTROY}
                    />
                    <IconButton
                        type={IconButtonType.EMAIL}
                    />
                    <IconButton
                        type={IconButtonType.CREATE_TASK}
                        onClick={onCreateTask}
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

            <CreateTaskModal
                isModalActive={isCreateTaskActive}
                onCreateTask={createTask}
                onDismiss={dismissCreateTask}
            />

            <CreateOfferModal
                isActive={isCreateOfferModalActive}
                onDismiss={dismissCreateOffer}
                onCreate={createOffer}
                initialLead={lead}
            />

            <CreateInvoiceModal
                isActive={isCreateInvoiceModalActive}
                onCreate={createInvoice}
                onDismiss={dismissCreateInvoice}
                initialLead={lead}
            />

        </>
    );
};

export default LeadPreview;