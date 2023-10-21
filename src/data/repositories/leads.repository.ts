import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {LeadModel} from "@/data/models/lead/lead.model";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {ClientModel} from "@/data/models/client.model";
import {LeadActivityModel} from "@/data/models/lead/lead-activity.model";

export class LeadsRepository {

    static async fetchLeadModel(leadId: number) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                leadId
            },
            method: 'get',
            url: `${BASE_URL}/leads/fetch-model`,
        }
        const response = await axiosInstance.request<LeadModel>(config)
        return response.data
    }

    static async searchLeads(searchValue: string) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                searchValue
            },
            method: 'get',
            url: `${BASE_URL}/leads/search`,
        }
        const response = await axiosInstance.request<LeadModel[]>(config)
        return response.data
    }

    static async fetchLeads(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/leads/fetch`,
        }
        const response = await axiosInstance.request<LeadModel[]>(config)
        return response.data
    }

    static async convertToClient(leadModel: LeadModel) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                leadModel
            },
            method: 'post',
            url: `${BASE_URL}/leads/convert-to-client`,
        }
        const response = await axiosInstance.request<ClientModel>(config)
        return response.data
    }

    static async createLead(dto: CreateLeadDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/leads/create`,
        }
        const response = await axiosInstance.request<LeadModel>(config)
        return response.data
    }

    static async updateLead(dto: UpdateLeadDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/leads/update`,
        }
        const response = await axiosInstance.request<LeadModel>(config)
        return response.data
    }

    static async createComment(dto: CreateLeadCommentDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/leads/create-comment`,
        }
        const response = await axiosInstance.request<LeadModel>(config)
        return response.data
    }

    static async fetchComments(leadId: number, fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            params: {
                leadId
            },
            method: 'post',
            url: `${BASE_URL}/leads/fetch-activity`,
        }
        const response = await axiosInstance.request<LeadActivityModel[]>(config)
        return response.data
    }

    static async destroyLeads(leadsId: number[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                leadsId: leadsId
            },
            method: 'delete',
            url: `${BASE_URL}/leads/delete-leads`,
        }
        const response = await axiosInstance.request(config)
        return response.data
    }

}