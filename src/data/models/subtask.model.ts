export interface SubtaskModel {
    id: number
    createdAt?: Date
    name?: string
    isDone?: boolean
    taskId?: number
    order?: number
}