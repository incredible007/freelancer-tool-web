import React from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import StickyHeader from "@/components/sticky-header/sticky-header";
import MainTh from "@/components/main-th/main-th";
import LeadRow from "@/pages-components/leads-page/lead-row";
import {useInvoicesStore} from "@/store/use-invoices.store";
import InvoiceRow from "@/pages-components/invoices-page/invoice-row";

const InvoicesTable = () => {

    const {
        invoices
    } = useInvoicesStore(state => state, shallow)

    return (
        <table>
            <StickyHeader>
                <MainTh title={''}/>
                <MainTh title={'Сумма'}/>
                <MainTh title={'Создан'}/>
                <MainTh title={'Описание'}/>
                <MainTh title={'Клиент или лид'}/>
            </StickyHeader>

            <tbody>
            {
                invoices.map(i => <InvoiceRow key={i.id} invoice={i}/>)
            }
            </tbody>
        </table>
    );
};

export default InvoicesTable;