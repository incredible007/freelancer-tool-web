import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import {SubtaskModel} from "@/data/models/subtask.model";
import {FetchDto} from "@/data/dto/fetch.dto";
import {TaskFilters} from "@/data/filters/task.filters";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";
import {TaskModel} from "@/data/models/task.model";

export class TasksRepository {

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
        const response = await axios.request<SubtaskModel>(config)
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
        const response = await axios.request<SubtaskModel[]>(config)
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
        const response = await axios.request<SubtaskModel>(config)
        return response.data
    }

    static async createTask(dto: CreateTaskDto, leadId?: number) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto,
                leadId: leadId
            },
            method: 'post',
            url: `${BASE_URL}/tasks/create`,
        }
        const response = await axios.request<TaskModel>(config)
        return response.data
    }

}