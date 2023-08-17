import {SystemNotificationDto} from "@/data/dto/system-notification.dto";

export interface BaseInterface {
    isFetching: boolean
    isBatching: boolean
    isLastBatch: boolean

    messages: SystemNotificationDto[]
    detachMessage: (message: SystemNotificationDto) => void
}