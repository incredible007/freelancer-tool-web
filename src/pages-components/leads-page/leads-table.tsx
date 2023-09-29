import React from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainTh from "@/components/main-th/main-th";
import LeadRow from "@/pages-components/leads-page/lead-row";
import StickyHeader from "@/components/sticky-header/sticky-header";
import {AnimatePresence} from "framer-motion";
import {useBaseStore} from "@/store/use-base.store";
import {TableTypes} from "@/data/enums/table-types";

const LeadsTable = () => {

    const {
        leads
    } = useLeadsStore(state => state, shallow)

    const {
        tableConstructors
    } = useBaseStore(state => state, shallow)

    return (
        <table>
            <StickyHeader>
                <MainTh
                    title={''}
                />
                {
                    tableConstructors
                        .filter(i => i.tableType === TableTypes.MAIN_LEADS)
                        .sort((a, b) => (a.customOrder ?? 0) - (b.customOrder ?? 0))
                        .map(i => (
                            <MainTh
                                key={i.id}
                                title={i.columnName ?? ''}
                            />
                        ))
                }
            </StickyHeader>

            <tbody>
            <AnimatePresence initial={false}>
                {
                    leads.map(i => (
                        <LeadRow
                            key={i.id}
                            lead={i}
                        />
                    ))
                }
            </AnimatePresence>
            </tbody>
        </table>
    );
};

export default LeadsTable;