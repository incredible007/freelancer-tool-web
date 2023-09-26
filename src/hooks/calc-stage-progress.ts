import {StageModel} from "@/data/models/stage.model";
import {StageTypes} from "@/data/enums/stage-types";

export default function calcStageProgress(stages: StageModel[], type: StageTypes, currStageId?: number) {
    const leadStages = stages
        .filter(i => i.stageType === type)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    const currIndex = leadStages.findIndex(e => e.id === currStageId)
    return (currIndex + 1) / leadStages.length * 100
}