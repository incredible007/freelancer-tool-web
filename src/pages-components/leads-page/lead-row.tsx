import React, {FC} from 'react';
import {LeadModel} from "@/data/models/lead.model";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import {ContactTypes} from "@/data/enums/contact-types";
import VStack from "@/components/layouts/vstack/v-stack";
import LabelButton from "@/components/buttons/label-button/label-button";
import HStack from "@/components/layouts/hstack/h-stack";
import classes from './leads-page.module.css'
import {useLeadPreviewStore} from "@/store/use-lead-preview.store";
import { motion } from 'framer-motion';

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

    const {
        showLeadPreview
    } = useLeadPreviewStore(state => state, shallow)

    return (
        <motion.tr
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%'  }}
            transition={{duration: 0.6, type: 'spring'}}
            exit={{ opacity: 0 }}
        >

            <td height={70}>
                <MainCheckbox
                    selected={selectedLeads.find(i => i.id === lead.id) !== undefined}
                    onUpdate={() => updateLeadSelection(lead)}
                />
            </td>

            <td>
                <LabelButton
                    onClick={() => showLeadPreview(lead)}
                    text={lead.name}
                />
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
                            lead.offers?.map(i => <LabelButton text={i.name} key={i.id}/>)
                    }
                </HStack>
            </td>


        </motion.tr>
    );
};

export default LeadRow;