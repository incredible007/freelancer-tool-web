import React, {useEffect, useState} from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {AnimatePresence} from "framer-motion";
import HStack from "@/components/layouts/hstack/h-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from '@/pages-components/leads-page/leads-page.module.css'
import LeadsTable from "@/pages-components/leads-page/leads-table";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import IconInput from "@/components/inputs/icon-input/icon-input";
import ConfirmDeleteModal from "@/pages-components/leads-page/confirm-delete-modal";
import MainLoader from "@/components/main-loader/main-loader";
import CreateLeadModal from "@/common/create-lead-modal/create-lead-modal";

const Leads = () => {

    const {
        isFetching,
        isLastBatch,
        isBatching,
        fetchLeads,
        messages,
        detachMessage,
        onCreate,
        onDelete,
        selectedLeads,
        isCreateModelActive,
        dismissCreate,
        createLead,
        fetchNextLeadsBatch
    } = useLeadsStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchLeads()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    function handleScroll(_: any, e: any) {
        if (e.target.scrollHeight - (e.target.scrollTop + window.innerHeight) < 300 && !isBatching && !isLastBatch) {
            fetchNextLeadsBatch()
        }
    }

    return (
        <>
            <CreateLeadModal
                isCreateModelActive={isCreateModelActive}
                dismissCreate={dismissCreate}
                createLead={createLead}
            />

            <ConfirmDeleteModal/>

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
                events={ { scroll: handleScroll } }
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
                        Лиды
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по имени лида'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedLeads.length > 0 &&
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
                                onClick={fetchLeads}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <MainLoader/>
                            :
                            <LeadsTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Leads;