import React from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainTh from "@/components/main-th/main-th";
import LeadRow from "@/pages-components/leads-page/lead-row";

const LeadsTable = () => {

    const {
        leads
    } = useLeadsStore(state => state, shallow)

    return (
        <table>
            <thead>
            <tr>
                <MainTh title={''}/>
                <MainTh title={'Лид'}/>
                <MainTh title={'Создан'}/>
                <MainTh title={'Телефон'}/>
                <MainTh title={'Почта'}/>
                <MainTh title={'Предложения'}/>
            </tr>
            </thead>

            <tbody>
            {
                leads.map(i => <LeadRow key={i.id} lead={i}/>)
            }
            </tbody>
        </table>
    );
};

export default LeadsTable;