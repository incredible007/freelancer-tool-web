import React, {useEffect, useState} from 'react';
import {useLeadPreviewStore} from "@/store/lead-preview/use-lead-preview.store";
import {shallow} from "zustand/shallow";
import {InvoiceModel} from "@/data/models/invoice.model";
import {InvoicesRepository} from "@/data/repositories/invoices.repository";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {makeId} from "@/utils/make-id";
import MainTh from "@/components/main-th/main-th";
import StickyHeader from "@/components/sticky-header/sticky-header";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import LabelButton from "@/components/buttons/label-button/label-button";
import MainLoader from "@/components/main-loader/main-loader";
import classes from './invoices.module.css'

const Invoices = () => {

    const [isFetching, setFetching] = useState(false)
    const [invoices, setInvoices] = useState<InvoiceModel[]>([])

    const {
        appendMessage,
        lead,
        selectedInvoices,
        updateInvoicesSelection
    } = useLeadPreviewStore(state => state, shallow)

    useEffect(() => {
        fetchInvoices()
    }, [])

    const fetchInvoices = async () => {
        setFetching(true)
        try {
            const invoices = await InvoicesRepository.fetchLeadInvoices(lead?.id, { take: 100 })
            setInvoices(invoices)
        } catch (e) {
            appendMessage({ id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR})
        }
        setFetching(false)
    }

    return (
        <>
            {
                isFetching ?
                    <MainLoader/>
                    :
                    <table className={classes.table}>
                        <StickyHeader>
                            <MainTh title={''}/>
                            <MainTh title={'Сумма'}/>
                            <MainTh title={'Создан'}/>
                            <MainTh title={'Описание'}/>
                            <MainTh title={'Клиент или лид'}/>
                        </StickyHeader>

                        <tbody>
                        {
                            invoices.map(invoice => (
                                <tr key={invoice.id}>
                                    <td height={70} width={50}>
                                        <MainCheckbox
                                            selected={selectedInvoices.find(i => i.id === invoice.id) !== undefined}
                                            onUpdate={() => updateInvoicesSelection(invoice)}
                                        />
                                    </td>

                                    <td>
                                        { invoice.amount }
                                    </td>

                                    <td>
                                        { prettyDateTime(invoice.createdAt) }
                                    </td>

                                    <td>
                                        { invoice.description }
                                    </td>

                                    <td>
                                        {
                                            invoice.client ?
                                                <LabelButton
                                                    // onClick={() => showLeadPreview(lead)}
                                                    text={invoice.client?.name ?? 'Нет имени'}
                                                />
                                                :
                                                <LabelButton
                                                    // onClick={() => showLeadPreview(lead)}
                                                    text={invoice.lead?.name ?? 'Нет имени'}
                                                />
                                        }
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
            }
        </>
    );
};

export default Invoices;