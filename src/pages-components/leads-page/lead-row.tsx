import React, {FC} from 'react';
import {LeadModel} from "@/data/models/lead.model";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import {ContactTypes} from "@/data/enums/contact-types";
import VStack from "@/components/layouts/vstack/v-stack";
import HighlightedLabel from "@/components/highlighted-label/highlighted-label";
import HStack from "@/components/layouts/hstack/h-stack";
import classes from './leads-page.module.css'

interface LeadRowProps {
    lead: LeadModel
}

const LeadRow: FC<LeadRowProps> = ({ lead }) => {

    const {
        onShowPreview,
        onDelete,
        selectedLeads,
        updateLeadSelection
    } = useLeadsStore(state => state, shallow)

    return (
        <tr>

            <td height={70}>
                <MainCheckbox
                    selected={selectedLeads.find(i => i.id === lead.id) !== undefined}
                    onUpdate={() => updateLeadSelection(lead)}
                />
            </td>

            <td
                className={classes.previewButtonTitle}
                onClick={() => onShowPreview(lead)}
            >
                { lead.name ?? 'Нет имени' }
            </td>

            <td>
                { prettyDateTime(lead.createdAt) }
            </td>

            <td>
                {
                    lead.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value ?? 'Undefined'
                }
            </td>

            <td>
                {
                    lead.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value ?? 'Undefined'
                }
            </td>

            <td width={400}>
                <HStack
                    gap={5}
                >
                    {
                        (lead.offers?.length === 0 || lead.offers === undefined) ?
                            <label>
                                { 'Предложений нет' }
                            </label>
                            :
                            lead.offers?.map(i => <HighlightedLabel text={i.name} key={i.id}/>)
                    }
                </HStack>
            </td>


        </tr>
    );
};

export default LeadRow;