import {SubtaskModel} from "@/data/models/subtask.model";

export interface TaskModel {
    id: number
    createdAt?: Date
    name?: string
    description?: string
    deadline?: Date
    isDone?: boolean
    doneAt?: Date
    order?: number

    subTasks?: SubtaskModel[]
}