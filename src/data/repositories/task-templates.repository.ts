import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {FetchDto} from "@/data/dto/fetch.dto";
import {TaskTemplateModel} from "@/data/models/task-template.model";
import {CreateTaskTemplateDto} from "@/data/dto/task-template/create-task-template.dto";
import {UpdateTaskTemplateDto} from "@/data/dto/task-template/update-task-template.dto";

export class TaskTemplatesRepository {

    static async searchTemplates(searchValue: string) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                searchValue
            },
            method: 'get',
            url: `${BASE_URL}/task-templates/search`,
        }
        const response = await axiosInstance.request<TaskTemplateModel[]>(config)
        return response.data
    }

    static async fetchTemplates(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/task-templates/fetch`,
        }
        const response = await axiosInstance.request<TaskTemplateModel[]>(config)
        return response.data
    }

    static async createTemplate(dto: CreateTaskTemplateDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/task-templates/create`,
        }
        const response = await axiosInstance.request<TaskTemplateModel>(config)
        return response.data
    }

    static async updateTemplate(dto: UpdateTaskTemplateDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/task-templates/update`,
        }
        const response = await axiosInstance.request<TaskTemplateModel>(config)
        return response.data
    }

    static async destroyTemplates(templatesId: number[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                templatesId: templatesId
            },
            method: 'delete',
            url: `${BASE_URL}/task-templates/delete-templates`,
        }
        const response = await axiosInstance.request(config)
        return response.data
    }

}