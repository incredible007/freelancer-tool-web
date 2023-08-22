import {PriorityTypes} from "@/data/enums/priority-types";
import {CreateSubtaskTemplateDto} from "@/data/dto/task-template/create-subtask-template.dto";

export interface CreateTaskTemplateDto {
    name?: string
    description?: string
    timePlanSec: number
    priority?: PriorityTypes

    subtaskTemplates: CreateSubtaskTemplateDto[]
}