import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {LeadModel} from "@/data/models/lead.model";
import {CreateLeadDto} from "@/data/dto/create-lead.dto";

export class LeadsRepository {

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
        const response = await axios.request<LeadModel[]>(config)
        return response.data
    }

    static async createLead(dto: CreateLeadDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/leads/create`,
        }
        const response = await axios.request<LeadModel>(config)
        return response.data
    }

}