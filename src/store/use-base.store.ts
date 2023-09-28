import {makeId} from "@/utils/make-id";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LoginDto} from "@/data/dto/login.dto";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {create} from "zustand";
import { createWithEqualityFn } from 'zustand/traditional'
import {shallow} from "zustand/shallow";
import {StageModel} from "@/data/models/stage.model";
import {StagesRepository} from "@/data/repositories/stages.repository";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {CustomFieldTemplatesRepository} from "@/data/repositories/custom-field-templates.repository";

interface BaseStoreState {
    isAuthorized: boolean
    token?: string
    messages: SystemNotificationDto[]
    isLoading: boolean

    //templates
    fieldTemplates: CustomFieldTemplateModel[]
    isFetchingFieldTemplates: boolean
    fetchTemplates: () => void

    stages: StageModel[]

    isConfirmLogoutActive: boolean

    detachMessage: (message: SystemNotificationDto) => void
    appendSuccessMessage: (message?: string) => void
    appendFailureMessage: (message?: string) => void
    toggleConfirmLogout: (val: boolean) => void
    logout: () => void

    //async
    login: (dto: LoginDto) => void
    fetchStages: () => void
}

export const useBaseStore = createWithEqualityFn(
    persist<BaseStoreState>(
        (set, get, store) => ({
            isAuthorized: false,
            messages: [],
            isLoading: false,

            stages: [],

            //templates
            fieldTemplates: [],
            isFetchingFieldTemplates: false,
            fetchTemplates: async () => {
                set({ isFetchingFieldTemplates: true })
                try {
                    const res = await CustomFieldTemplatesRepository.fetchTemplateFields()
                    set({
                        fieldTemplates: res
                    })
                } catch (e) {
                    get().appendFailureMessage(`${e}`)
                }
                set({ isFetchingFieldTemplates: false })
            },

            isConfirmLogoutActive: false,

            detachMessage: (message) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),
            appendSuccessMessage: (message) => set({
                messages: [{id: makeId(), message, type: SystemNotificationType.SUCCESS }]
            }),
            appendFailureMessage: (message) => set({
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
            },
            fetchStages: async () => {
                try {
                    const res = await StagesRepository.fetchStages()
                    set({
                        stages: res
                    })
                } catch (e) {
                    get().appendFailureMessage()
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