import React, {FC} from 'react';
import {LeadModel} from "@/data/models/lead/lead.model";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import {ContactTypes} from "@/data/enums/contact-types";
import LabelButton from "@/components/buttons/label-button/label-button";
import HStack from "@/components/layouts/hstack/h-stack";
import {useLeadPreviewStore} from "@/store/use-lead-preview.store";
import { motion } from 'framer-motion';
import { ProgressBar } from '@trcitw/stardev-uikit-lib'
import {useBaseStore} from "@/store/use-base.store";
import {StageTypes} from "@/data/enums/stage-types";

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

    const {
        stages
    } = useBaseStore(state => state, shallow)

    const calcStageProgress = () => {
        const leadStages = stages
            .filter(i => i.stageType === StageTypes.LEAD)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        const currIndex = leadStages.findIndex(e => e.id === lead.stageId)
        const percent = (currIndex + 1) / leadStages.length * 100
        return percent
    }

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

            <td width={200} style={{padding: 20}}>
                <ProgressBar
                    progressPercent={calcStageProgress()}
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