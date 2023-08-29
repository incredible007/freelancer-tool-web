import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";
import {SystemNotificationDto} from "@/data/dto/system-notification.dto";
import {LeadModel} from "@/data/models/lead.model";
import {LeadCommentModel} from "@/data/models/lead-comment.model";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationType} from "@/data/enums/system-notification-type";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";

interface LeadPreviewStoreState {
    isFetching: boolean
    isPreviewModalActive: boolean
    lead?: LeadModel
    leadComments: LeadCommentModel[]
    leadTasks: TaskModel[]

    isConfirmDeleteActive: boolean
    isConfirmConvertToClientActive: boolean
    isCreateTaskActive: boolean

    messages: SystemNotificationDto[]
    detachMessage: (message: SystemNotificationDto) => void

    showLeadPreview: (value: LeadModel) => void
    dismissPreview: () => void
    onConvertToClient: () => void
    dismissConvertToClient: () => void
    onDelete: () => void
    dismissDelete: () => void
    onCreateTask: () => void
    dismissCreateTask: () => void

    fetchLeadModel: () => void
    fetchTasks: () => void
    fetchLeadComments: () => void
    destroyLead: () => void
    createComment: (dto: CreateLeadCommentDto) => void
    updateLead: (dto: UpdateLeadDto) => void
    createTask: (dto: CreateTaskDto) => void
    createSubtask: (dto: CreateSubtaskDto) => void
    updateSubtask: (dto: UpdateSubtaskDto) => void
}

export const useLeadPreviewStore = create(
    persist<LeadPreviewStoreState>(
        (set, get, store) => ({
            isFetching: true,
            isPreviewModalActive: false,
            leadComments: [],
            leadTasks: [],

            isConfirmDeleteActive: false,
            isConfirmConvertToClientActive: false,
            isCreateTaskActive: false,

            messages: [],
            detachMessage: (message: SystemNotificationDto) => set({
                messages: get().messages.filter(i => i.id !== message.id)
            }),

            showLeadPreview: (value) => {
                set({
                    isPreviewModalActive: true,
                    lead: value
                })
                get().fetchLeadModel()
            },
            dismissPreview: () => set({
                isPreviewModalActive: false,
                lead: undefined,
                leadComments: []
            }),
            onConvertToClient: () => {
            },
            dismissConvertToClient: () => {
            },
            onDelete: () => set({
                isConfirmDeleteActive: true
            }),
            dismissDelete: () => set({
                isConfirmDeleteActive: false
            }),
            onCreateTask: () => set({
                isCreateTaskActive: true
            }),
            dismissCreateTask: () => set({
                isCreateTaskActive: false
            }),

            fetchLeadModel: async () => {
                const id = get().lead?.id
                if (!id) return
                set({ isFetching: true })
                try {
                    const res = await LeadsRepository.fetchLeadModel(id)
                    get().fetchTasks()
                    set({
                        lead: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
                set({ isFetching: false })
            },
            fetchLeadComments: async () => {
                const id = get().lead?.id
                if (!id) return
                try {
                    const res = await LeadsRepository.fetchComments(id)
                    set({
                        leadComments: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            destroyLead: async () => {
            },
            createComment: async (dto: CreateLeadCommentDto) => {
                try {
                    const res = await LeadsRepository.createComment(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        leadComments: [res, ...get().leadComments],
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateLead: async (dto: UpdateLeadDto) => {
            },
            fetchTasks: async () => {
                try {
                    const res = await TasksRepository.fetchTasks({ take: 10 }, { isDone: false })
                    set({
                        leadTasks: res,
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createTask: async (dto) => {
                try {
                    const res = await TasksRepository.createTask(dto, get().lead?.id)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        leadTasks: [res, ...get().leadTasks],
                        isCreateTaskActive: false,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            createSubtask: async (dto) => {
                try {
                    await TasksRepository.createSubtask(dto)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            },
            updateSubtask: async (dto) => {
                try {
                    const res = await TasksRepository.updateSubtask(dto)
                    // const tasks = get().leadTasks
                    //     ?.map(t => t.id === res.taskId ? {
                    //         ...t,
                    //         subTasks: t.subTasks?.map(s => s.id === res.id ? res : s)
                    //     } : t)
                    const success = { id: makeId(), type: SystemNotificationType.SUCCESS }
                    set({
                        // leadTasks: tasks,
                        messages: [...get().messages, success]
                    })
                } catch (e) {
                    const failure = { id: makeId(), message: `${e}`, type: SystemNotificationType.ERROR }
                    set({
                        messages: [...get().messages, failure]
                    })
                }
            }
        }),
        {
            name: 'useLeadPreviewStore', // unique name
            storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
            skipHydration: true
        }
    )
)