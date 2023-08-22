import {PriorityTypes} from "@/data/enums/priority-types";
import {SubtaskTemplateModel} from "@/data/models/subtask-template.model";

export interface TaskTemplateModel {
    id: number
    createdAt?: Date
    name?: string
    description?: string
    timePlanSec?: number
    priority?: PriorityTypes

    subtaskTemplates: SubtaskTemplateModel[]
}