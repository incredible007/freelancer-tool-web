import {CreateTaskDto} from "@/data/dto/task/create-task.dto";

export interface UpdateTaskDto extends CreateTaskDto {
    id: number
    order?: number
    isDone?: boolean
}