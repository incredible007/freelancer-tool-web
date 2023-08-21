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
import CreateLead from "@/pages-components/leads-page/create-lead";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import IconInput from "@/components/inputs/icon-input/icon-input";
import LeadPreview from "@/pages-components/leads-page/lead-preview";
import ConfirmDeleteModal from "@/pages-components/leads-page/confirm-delete-modal";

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
        selectedLeads
    } = useLeadsStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchLeads()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>
            <CreateLead/>

            <LeadPreview/>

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
                            <label>
                                Загрузка...
                            </label>
                            :
                            <LeadsTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>

        </>
    );
};

export default Leads;