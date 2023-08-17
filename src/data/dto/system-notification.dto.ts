import {SystemNotificationType} from "@/data/enums/system-notification-type";

export interface SystemNotificationDto {
    id: string
    message?: string
    type?: SystemNotificationType
}