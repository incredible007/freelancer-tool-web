import React, {FC} from 'react';
import {LeadModel} from "@/data/models/lead/lead.model";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import {ContactTypes} from "@/data/enums/contact-types";
import LabelButton from "@/components/buttons/label-button/label-button";
import HStack from "@/components/layouts/hstack/h-stack";
import {useLeadPreviewStore} from "@/store/lead-preview/use-lead-preview.store";
import { motion } from 'framer-motion';
import { ProgressBar } from '@trcitw/stardev-uikit-lib'
import {useBaseStore} from "@/store/use-base.store";
import {StageTypes} from "@/data/enums/stage-types";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";
import {TableTypes} from "@/data/enums/table-types";
import {makeId} from "@/utils/make-id";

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
        tableConstructors
    } = useBaseStore(state => state, shallow)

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
            onClick={() => showLeadPreview(lead)}
        >

            <td height={70}>
                <MainCheckbox
                    selected={selectedLeads.find(i => i.id === lead.id) !== undefined}
                    onUpdate={() => updateLeadSelection(lead)}
                />
            </td>

            {
                tableConstructors
                    .filter(i => i.tableType === TableTypes.MAIN_LEADS)
                    .sort((a, b) => (a.customOrder ?? 0) - (b.customOrder ?? 0))
                    .map(i => lead.customFieldValues?.find(f => f.customFieldTemplateId === i.customFieldTemplateId))
                    // .filter(i => i !== undefined && i !== null && i)
                    .map(i => (
                        <td
                            key={makeId()}
                        >
                            {
                                `${i?.value === '' ? 'Нет значения' : i?.value }`
                            }
                        </td>
                    ))
            }

        </motion.tr>
    );
};

export default LeadRow;