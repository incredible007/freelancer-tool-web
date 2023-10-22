import {makeId} from "@/utils/make-id";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LoginDto} from "@/data/dto/login.dto";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {create} from "zustand";
import { createWithEqualityFn } from 'zustand/traditional'
import {shallow} from "zustand/shallow";
import {StageModel} from "@/data/models/stage.model";
import {StagesRepository} from "@/data/repositories/stages.repository";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {CustomFieldTemplatesRepository} from "@/data/repositories/custom-field-templates.repository";
import {TableConstructorModel} from "@/data/models/table-constructor.model";
import {TableConstructorsRepository} from "@/data/repositories/table-constructors.repository";
import {AuthRepository} from "@/data/repositories/auth.repository";

interface BaseStoreState {
    isAuthorized: boolean
    token?: string
    messages: SystemNotificationDto[]
    isLoading: boolean

    //table constructors
    tableConstructors: TableConstructorModel[]
    isFetchingTableConstructors: boolean
    fetchTableConstructor: () => void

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

            //table constructors
            tableConstructors: [],
            isFetchingTableConstructors: true,
            fetchTableConstructor: async () => {
                set({ isFetchingTableConstructors: true })
                try {
                    const res = await TableConstructorsRepository.fetchConstructors()
                    set({
                        tableConstructors: res
                    })
                } catch (e) {
                    get().appendFailureMessage(`${e}`)
                }
                set({ isFetchingTableConstructors: false })
            },

            //templates
            fieldTemplates: [],
            isFetchingFieldTemplates: true,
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
                messages: [{id: makeId(), message, type: SystemNotificationTypes.SUCCESS }]
            }),
            appendFailureMessage: (message) => set({
                messages: [{id: makeId(), message, type: SystemNotificationTypes.ERROR }]
            }),
            toggleConfirmLogout: (val) => set({
                isConfirmLogoutActive: val
            }),
            logout: () => {
                localStorage.setItem('TOKEN', '')
                set({
                    isAuthorized: false,
                    isConfirmLogoutActive: false,
                    token: undefined
                })
            },

            login: async (dto) => {
                try {
                    const res = await AuthRepository.login(dto)
                    localStorage.setItem('TOKEN', res.token)
                    set({
                        isAuthorized: true,
                        token: res.token
                    })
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