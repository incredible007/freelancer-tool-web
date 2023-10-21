import {SystemNotificationTypes} from "@/data/enums/system-notification-types";

export interface SystemNotificationDto {
    id: string
    message?: string
    type?: SystemNotificationTypes
}