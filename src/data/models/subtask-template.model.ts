import {TaskTemplateModel} from "@/data/models/task-template.model";

export interface SubtaskTemplateModel {
    id: number
    createdAt?: Date
    taskTemplateId?: number
    name?: string

    taskTemplate?: TaskTemplateModel
}