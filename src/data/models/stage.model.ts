import {StageTypes} from "@/data/enums/stage-types";

export interface StageModel {
    id: number
    createdAt?: Date
    color?: string
    name?: string
    description?: string
    order?: number
    stageType?: StageTypes
}