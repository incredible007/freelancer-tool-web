import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {ClientModel} from "@/data/models/client.model";
import {FetchDto} from "@/data/dto/fetch.dto";
import {CreateClientDto} from "@/data/dto/clients/create-client.dto";
import {UpdateClientDto} from "@/data/dto/clients/update-client.dto";
import {CreateClientCommentDto} from "@/data/dto/clients/create-client-comment.dto";
import {ClientCommentModel} from "@/data/models/client-comment.model";

export class ClientsRepository {

    static async searchClients(searchValue: string) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                searchValue
            },
            method: 'get',
            url: `${BASE_URL}/clients/search`,
        }
        const response = await axiosInstance.request<ClientModel[]>(config)
        return response.data
    }

    static async fetchClients(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/clients/fetch`,
        }
        const response = await axiosInstance.request<ClientModel[]>(config)
        return response.data
    }

    static async createClient(dto: CreateClientDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/clients/create`,
        }
        const response = await axiosInstance.request<ClientModel>(config)
        return response.data
    }

    static async updateClient(dto: UpdateClientDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/clients/update`,
        }
        const response = await axiosInstance.request<ClientModel>(config)
        return response.data
    }

    static async createComment(dto: CreateClientCommentDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/clients/create-comment`,
        }
        const response = await axiosInstance.request<ClientCommentModel>(config)
        return response.data
    }

    static async fetchComments(clientId: number, fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            params: {
                clientId
            },
            method: 'post',
            url: `${BASE_URL}/clients/fetch-comments`,
        }
        const response = await axiosInstance.request<ClientCommentModel[]>(config)
        return response.data
    }

    static async destroyClients(clientIds: number[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                clientIds: clientIds
            },
            method: 'delete',
            url: `${BASE_URL}/clients/delete-clients`,
        }
        const response = await axiosInstance.request(config)
        return response.data
    }

}