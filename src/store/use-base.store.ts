import {makeId} from "@/utils/make-id";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LoginDto} from "@/data/dto/login.dto";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {create} from "zustand";
import { createWithEqualityFn } from 'zustand/traditional'
import {shallow} from "zustand/shallow";

interface BaseStoreState {
    isAuthorized: boolean
    token?: string
    messages: SystemNotificationDto[]
    isLoading: boolean

    isConfirmLogoutActive: boolean

    detachMessage: (message: SystemNotificationDto) => void
    appendSuccessMessage: (message: string) => void
    appendFailureMessage: (message: string) => void
    toggleConfirmLogout: (val: boolean) => void
    logout: () => void

    login: (dto: LoginDto) => void
}

export const useBaseStore = createWithEqualityFn(
    persist<BaseStoreState>(
        (set, get, store) => ({
            isAuthorized: false,
            messages: [],
            isLoading: false,

            isConfirmLogoutActive: false,

            detachMessage: (message) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),
            appendSuccessMessage: (message: string) => set({
                messages: [{id: makeId(), message, type: SystemNotificationType.SUCCESS }]
            }),
            appendFailureMessage: (message: string) => set({
                messages: [{id: makeId(), message, type: SystemNotificationType.ERROR }]
            }),
            toggleConfirmLogout: (val) => set({
                isConfirmLogoutActive: val
            }),
            logout: () => {
                set({
                    isAuthorized: false,
                    isConfirmLogoutActive: false,
                    token: undefined
                })
            },

            login: async (dto) => {
                try {
                    // const res = await AuthRepository.login(dto)
                    // set({
                    //     isAuthorized: true,
                    //     token: res.token
                    // })
                } catch (e) {
                    get().appendFailureMessage(`Неверный логин или пароль`)
                }
            }
        }),
        {
            name: 'useBaseStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    ),
    shallow
)