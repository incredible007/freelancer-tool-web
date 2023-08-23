import React, {FC} from 'react';
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import classes from "./task-templates-page.module.css";
import {useTaskTemplatesStore} from "@/store/use-tasks-templates.store";
import {shallow} from "zustand/shallow";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import LabelButton from "@/components/buttons/label-button/label-button";

interface TaskTemplateRowProps {
    template: TaskTemplateModel
}

const TaskTemplateRow: FC<TaskTemplateRowProps> = ({ template }) => {

    const {
        selectedTemplates,
        onShowPreview,
        updateTemplateSelection
    } = useTaskTemplatesStore(state => state, shallow)

    return (
        <tr>

            <td height={70}>
                <MainCheckbox
                    selected={selectedTemplates.find(i => i.id === template.id) !== undefined}
                    onUpdate={() => updateTemplateSelection(template)}
                />
            </td>

            <td>
                <LabelButton
                    onClick={() => onShowPreview(template)}
                    text={template.name ?? 'Нет имени'}
                />
            </td>

            <td
                onClick={() => onShowPreview(template)}
                width={600}
            >
                { template.description ?? 'Нет названия' }
            </td>

            <td
                onClick={() => onShowPreview(template)}
            >
                { `${(template.timePlanSec ?? 0) / 3600} трудочасов` }
            </td>

            <td
                onClick={() => onShowPreview(template)}
            >
                { `${template.subtaskTemplates.length} задач` }
            </td>


        </tr>
    );
};

export default TaskTemplateRow;