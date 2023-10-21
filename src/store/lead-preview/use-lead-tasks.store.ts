import {StateCreator} from "zustand";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {LeadPreviewStoreState} from "@/store/lead-preview/use-lead-preview.store";

export interface LeadTasksState {
    leadTasks: TaskModel[]
    fetchTasks: () => void
    onCreateTask: () => void
    dismissCreateTask: () => void
    updateTasksOrder: (arr: TaskModel[]) => void
    createTask: (dto: CreateTaskDto) => void
    createSubtask: (dto: CreateSubtaskDto) => void
    updateSubtask: (dto: UpdateSubtaskDto) => void
    updateSubtasksOrder: (dto: UpdateSubtaskDto[]) => void
}

export const useLeadTasksStore: StateCreator<
    LeadPreviewStoreState & LeadTasksState,
    [],
    [],
    LeadTasksState
> = (set, get, store) => ({
    leadTasks: [],
    updateTasksOrder: async (arr) => {
        try {
            await TasksRepository.updateTasksOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    onCreateTask: () => set({
        isCreateTaskActive: true
    }),
    dismissCreateTask: () => set({
        isCreateTaskActive: false
    }),
    fetchTasks: async () => {
        try {
            const res = await TasksRepository.fetchTasks(
                { take: 10 },
                { isDone: false, leadId: get().lead?.id }
            )
            set({
                leadTasks: res,
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    createTask: async (dto) => {
        try {
            const res = await TasksRepository.createTask({ ...dto, leadId: get().lead?.id})
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            set({
                leadTasks: [res, ...get().leadTasks],
                isCreateTaskActive: false,
                messages: [...get().messages, success]
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    createSubtask: async (dto) => {
        try {
            await TasksRepository.createSubtask(dto)
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            set({
                messages: [...get().messages, success],
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    updateSubtask: async (dto) => {
        try {
            await TasksRepository.updateSubtask(dto)
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            set({
                messages: [...get().messages, success]
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    updateSubtasksOrder: async (arr: UpdateSubtaskDto[]) => {
        try {
            await TasksRepository.updateSubtasksOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
})