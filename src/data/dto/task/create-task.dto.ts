import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";

export interface CreateTaskDto {
    name?: string
    description?: string
    deadline?: Date
    leadId?: number
    clientId?: number
    orderId?: number
    offerId?: number
    invoiceId?: number

    subTasks?: CreateSubtaskDto[]
}