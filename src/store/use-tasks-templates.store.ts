import {BaseInterface} from "@/store/index";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import {CreateTaskTemplateDto} from "@/data/dto/task-template/create-task-template.dto";
import {UpdateTaskTemplateDto} from "@/data/dto/task-template/update-task-template.dto";
import {TaskTemplatesRepository} from "@/data/repositories/task-templates.repository";

interface TasksTemplatesStoreState extends BaseInterface {
    templates: TaskTemplateModel[]
    selectedTemplates: TaskTemplateModel[]

    isCreateModalActive: boolean

    previewTemplateModel?: TaskTemplateModel
    isPreviewModalActive: boolean

    isConfirmDeleteActive: boolean

    onCreate: () => void
    dismissCreate: () => void
    onShowPreview: (value: TaskTemplateModel) => void
    dismissPreview: () => void
    onDelete: () => void
    dismissDelete: () => void
    updateTemplateSelection: (lead: TaskTemplateModel) => void

    fetchTemplates: () => void
    destroyTemplates: () => void
    createTemplate: (dto: CreateTaskTemplateDto) => void
    updateTemplate: (dto: UpdateTaskTemplateDto) => void
    searchTemplates: (value: string) => void
}

export const useTaskTemplatesStore = create(
    persist<TasksTemplatesStoreState>(
        (set, get, store) => ({
            templates: [],
            selectedTemplates: [],

            isCreateModalActive: false,

            isPreviewModalActive: false,

            isConfirmDeleteActive: false,

            isFetching: false,
            isBatching: false,
            isLastBatch: false,
            batchSize: 20,

            messages: [],
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            onCreate: () => set({
                isCreateModalActive: true
            }),
            dismissCreate: () => set({
                isCreateModalActive: false
            }),
            onShowPreview: (value) => set({
                isPreviewModalActive: true,
                previewTemplateModel: value
            }),
            dismissPreview: () => set({
                isPreviewModalActive: false,
                previewTemplateModel: undefined,
            }),
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            updateTemplateSelection: (lead) => {
                const isInclude = get().selectedTemplates.find(i => i.id === lead.id) !== undefined
                const exclude = get().selectedTemplates.filter(i => i.id !== lead.id)
                const include = [lead, ...get().selectedTemplates]
                set({
                    selectedTemplates: isInclude ? exclude : include
                })
            },

            fetchTemplates: async () => {
                set({ isFetching: true })
                try {
                    const res = await TaskTemplatesRepository.fetchTemplates({ take: get().batchSize })
                    set({
                        isLastBatch: res.length < get().batchSize,
                        templates: res
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            destroyTemplates: async () => {
                try {
                    await TaskTemplatesRepository.destroyTemplates(get().selectedTemplates.map(i => i.id))
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        templates: get().templates.filter(i => get().selectedTemplates.find(f => f.id === i.id) === undefined),
                        isConfirmDeleteActive: false,
                        selectedTemplates: [],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createTemplate: async (dto) => {
                try {
                    const res = await TaskTemplatesRepository.createTemplate(dto)
                    const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
                    set({
                        templates: [res, ...get().templates],
                        isCreateModalActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            searchTemplates: async (value: string) => {
            },
            updateTemplate: async (dto) => {
                try {
                    const res = await TaskTemplatesRepository.updateTemplate(dto)
                    const success = { id: makeId(), message: 'Данные сохранены', type: SystemNotificationTypes.SUCCESS }
                    set({
                        templates: get().templates.map(i => i.id === res.id ? res : i),
                        isPreviewModalActive: false,
                        previewTemplateModel: undefined,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            }
        }),
        {
            name: 'useTaskTemplatesStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)