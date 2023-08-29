import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";

export interface CreateTaskDto {
    name?: string
    description?: string
    deadline?: Date

    subTasks?: CreateSubtaskDto[]
}