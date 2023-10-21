import {StateCreator} from "zustand";
import {OfferPreviewStoreState} from "@/store/offer-preview/use-offer-preview.store";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {TaskModel} from "@/data/models/task.model";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import {TasksRepository} from "@/data/repositories/tasks.repository";

export interface OfferTasksState {
    isCreateTaskActive: boolean
    offerTasks: TaskModel[]

    onCreateTask: () => void
    dismissCreateTask: () => void
    fetchTasks: () => void

    createTask: (dto: CreateTaskDto) => void
    createSubtask: (dto: CreateSubtaskDto) => void
    updateSubtask: (dto: UpdateSubtaskDto) => void
    updateTaskOrder: (arr: TaskModel[]) => void
    updateSubtasksOrder: (arr: UpdateSubtaskDto[]) => void
}

export const useOfferTasksStore: StateCreator<
    OfferPreviewStoreState & OfferTasksState,
    [],
    [],
    OfferTasksState
> = (set, get, store) => ({
    offerTasks: [],

    isCreateTaskActive: false,

    onCreateTask: () => set({
        isCreateTaskActive: true
    }),
    dismissCreateTask: () => set({
        isCreateTaskActive: false
    }),

    updateTaskOrder: async (arr) => {
        try {
            await TasksRepository.updateTasksOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    updateSubtasksOrder: async (arr) => {
        try {
            await TasksRepository.updateSubtasksOrder(arr)
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },
    createTask: async (dto) => {
        try {
            const res = await TasksRepository.createTask({ ...dto, leadId: get().offer?.id})
            const success = { id: makeId(), type: SystemNotificationTypes.SUCCESS }
            set({
                offerTasks: [res, ...get().offerTasks],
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
                messages: [...get().messages, success]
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
    fetchTasks: async () => {
        try {
            const res = await TasksRepository.fetchTasks({ take: 10 }, { isDone: false, leadId: get().offer?.id })
            set({
                offerTasks: res,
            })
        } catch (e) {
            const failure = { id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR }
            set({
                messages: [...get().messages, failure]
            })
        }
    },

})