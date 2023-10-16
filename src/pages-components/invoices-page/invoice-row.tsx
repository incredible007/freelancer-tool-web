import React, {FC} from 'react';
import {InvoiceModel} from "@/data/models/invoice.model";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {useInvoicesStore} from "@/store/use-invoices.store";
import {shallow} from "zustand/shallow";
import {prettyDateTime} from "@/utils/date-formatter";
import LabelButton from "@/components/buttons/label-button/label-button";
import {useLeadPreviewStore} from "@/store/lead-preview/use-lead-preview.store";

interface InvoiceRowProps {
    invoice: InvoiceModel
}

const InvoiceRow: FC<InvoiceRowProps> = ({ invoice }) => {

    const {
        selectedInvoices,
        updateInvoicesSelection
    } = useInvoicesStore(state => state, shallow)

    const {
        showLeadPreview
    } = useLeadPreviewStore(state => state, shallow)

    const onShowLeadPreview = () => {
        if (!invoice.lead) return
        showLeadPreview(invoice.lead)
    }

    return (
        <tr>
            <td height={70}>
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
                            onClick={onShowLeadPreview}
                            text={invoice.lead?.name ?? 'Нет имени'}
                        />
                }
            </td>
        </tr>
    );
};

export default InvoiceRow;