import {PriorityTypes} from "@/data/enums/priority-types";
import {UpdateSubtaskTemplateDto} from "@/data/dto/task-template/update-subtask-template.dto";

export interface UpdateTaskTemplateDto {
    id: number
    name?: string
    description?: string
    timePlanSec: number
    priority?: PriorityTypes

    subtaskTemplates: UpdateSubtaskTemplateDto[]
}