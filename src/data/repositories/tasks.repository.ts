import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {SubtaskModel} from "@/data/models/subtask.model";
import {FetchDto} from "@/data/dto/fetch.dto";
import {TaskFilters} from "@/data/filters/task.filters";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {TaskModel} from "@/data/models/task.model";
import {UpdateTaskDto} from "@/data/dto/task/update-task.dto";

export class TasksRepository {

    static async updateSubtasksOrder(dto: UpdateSubtaskDto[]): Promise<SubtaskModel[]> {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'put',
            url: `${BASE_URL}/tasks/update-subtasks-order`,
        }
        const response = await axiosInstance.request<SubtaskModel[]>(config)
        return response.data
    }

    static async updateTasksOrder(dto: UpdateTaskDto[]): Promise<TaskModel[]> {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'put',
            url: `${BASE_URL}/tasks/update-tasks-order`,
        }
        const response = await axiosInstance.request<TaskModel[]>(config)
        return response.data
    }

    static async createSubtask(dto: CreateSubtaskDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/tasks/create-subtask`,
        }
        const response = await axiosInstance.request<SubtaskModel>(config)
        return response.data
    }

    static async fetchTasks(fetch?: FetchDto, filters?: TaskFilters) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch,
                filters
            },
            method: 'post',
            url: `${BASE_URL}/tasks/fetch`,
        }
        const response = await axiosInstance.request<SubtaskModel[]>(config)
        return response.data
    }

    static async updateSubtask(dto: UpdateSubtaskDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'put',
            url: `${BASE_URL}/tasks/update-subtask`,
        }
        const response = await axiosInstance.request<SubtaskModel>(config)
        return response.data
    }

    static async createTask(dto: CreateTaskDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto,
            },
            method: 'post',
            url: `${BASE_URL}/tasks/create`,
        }
        const response = await axiosInstance.request<TaskModel>(config)
        return response.data
    }

}