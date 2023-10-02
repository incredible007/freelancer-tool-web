import React, {useState} from 'react';
import {OfferTabs} from "@/common/offer-preview/offer-tabs";
import VStack from "@/components/layouts/vstack/v-stack";
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";
import {shallow} from "zustand/shallow";
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import MainLoader from "@/components/main-loader/main-loader";
import Info from "@/common/offer-preview/tabs/info/info";
import CreateOfferItemModal from "@/components/create-offer-item-modal/create-offer-item-modal";
import Header from "@/common/offer-preview/header/header";
import ConfirmModal from "@/components/confirm-modal/confirm-modal";
import CreateTaskModal from "@/components/create-task-modal/create-task-modal";
import CreateOfferModal from "@/components/create-offer-modal/create-offer-modal";
import UpdateOfferItemModal from "@/components/UpdateOfferItemModal/UpdateOfferItemModal";

const OfferPreview = () => {

    const {
        messages,
        detachMessage,
        isPreviewModalActive,
        dismissPreview,
        isFetching,
        isCreateOfferItemActive,
        dismissCreateOfferItem,
        createOfferItem,
        isConfirmDeleteOfferItemActive,
        dismissDestroyOfferItem,
        destroyOfferItem,
        isCreateTaskActive,
        dismissCreateTask,
        createTask,
        isUpdateOfferItemActive,
        updateOfferItemModel,
        updateOfferItem,
        dismissUpdateOfferItem
    } = useOfferPreviewStore(state => state, shallow)

    const [currTab, setTab] = useState<OfferTabs>(OfferTabs.INFO)

    const renderContent = () => {
        switch (currTab) {
            case OfferTabs.FILES: return <></>
            case OfferTabs.INVOICES: return <></>
            case OfferTabs.TASKS: return <></>
            case OfferTabs.NOTES: return <></>
            case OfferTabs.INFO: return <Info/>
        }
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
                                    <Header
                                        currTab={currTab}
                                        onUpdate={setTab}
                                    />

                                    { renderContent() }
                                </>
                        }
                    </VStack>
                </OverlayScrollbarsComponent>
            </FullscreenModal>

            <CreateTaskModal
                isModalActive={isCreateTaskActive}
                onDismiss={dismissCreateTask}
                onCreateTask={createTask}
            />

            <CreateOfferItemModal
                isActive={isCreateOfferItemActive}
                onCreate={createOfferItem}
                onDismiss={dismissCreateOfferItem}
            />

            <ConfirmModal
                title={'Подтвердите удаление'}
                description={'Описание'}
                isConfirmActive={isConfirmDeleteOfferItemActive}
                onDismiss={dismissDestroyOfferItem}
                onConfirm={destroyOfferItem}
            />

            <UpdateOfferItemModal
                isActive={isUpdateOfferItemActive}
                initialDto={updateOfferItemModel}
                onUpdate={updateOfferItem}
                onDismiss={dismissUpdateOfferItem}
            />
        </>
    );
};

export default OfferPreview;