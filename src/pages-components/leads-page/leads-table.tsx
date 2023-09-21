import React from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainTh from "@/components/main-th/main-th";
import LeadRow from "@/pages-components/leads-page/lead-row";
import StickyHeader from "@/components/sticky-header/sticky-header";
import {AnimatePresence} from "framer-motion";

const LeadsTable = () => {

    const {
        leads
    } = useLeadsStore(state => state, shallow)

    return (
        <table>
            <StickyHeader>
                <MainTh title={''}/>
                <MainTh title={'Лид'}/>
                <MainTh title={'Стадия'}/>
                <MainTh title={'Создан'}/>
                <MainTh title={'Телефон'}/>
                <MainTh title={'Почта'}/>
                <MainTh title={'Предложения'}/>
            </StickyHeader>

            <tbody>
            <AnimatePresence initial={false}>
                {
                    leads.map(i => <LeadRow key={i.id} lead={i}/>)
                }
            </AnimatePresence>
            </tbody>
        </table>
    );
};

export default LeadsTable;