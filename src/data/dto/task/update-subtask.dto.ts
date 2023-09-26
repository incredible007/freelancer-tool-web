import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";

export interface UpdateSubtaskDto extends CreateSubtaskDto {
    id: number
    isDone?: boolean
    order?: number
}