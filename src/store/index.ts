import {SystemNotificationDto} from "@/data/dto/system-notification.dto";

export interface BaseInterface {
    isFetching: boolean
    isBatching: boolean
    isLastBatch: boolean
    batchSize: number

    messages: SystemNotificationDto[]
    detachMessage: (message: SystemNotificationDto) => void
}