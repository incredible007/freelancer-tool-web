import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {OfferModel} from "@/data/models/offer.model";
import {OfferCommentModel} from "@/data/models/offer-comment.model";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import {OfferServiceTaskModel} from "@/data/models/offer-service-task.model";
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead.model";

export class OffersRepository {

    static async searchOffers(searchValue: string) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                searchValue
            },
            method: 'get',
            url: `${BASE_URL}/offers/search`,
        }
        const response = await axios.request<OfferModel[]>(config)
        return response.data
    }

    static async createServiceTask(dto: CreateOfferServiceTaskDto, offerId?: number) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                offerId
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/create-service-task`,
        }
        const response = await axios.request<OfferServiceTaskModel>(config)
        return response.data
    }

    static async fetchOffers(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/offers/fetch`,
        }
        const response = await axios.request<OfferModel[]>(config)
        return response.data
    }

    static async createOffer(dto: CreateLeadDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/create`,
        }
        const response = await axios.request<OfferModel>(config)
        return response.data
    }

    static async updateOffer(dto: UpdateLeadDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/update`,
        }
        const response = await axios.request<OfferModel>(config)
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
            url: `${BASE_URL}/offers/create-comment`,
        }
        const response = await axios.request<OfferModel>(config)
        return response.data
    }

    static async fetchComments(offerId: number, fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            params: {
                offerId
            },
            method: 'post',
            url: `${BASE_URL}/offers/fetch-comments`,
        }
        const response = await axios.request<OfferCommentModel[]>(config)
        return response.data
    }

    static async destroyOffers(leadsId: number[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                leadsId: leadsId
            },
            method: 'delete',
            url: `${BASE_URL}/offers/delete-offers`,
        }
        const response = await axios.request(config)
        return response.data
    }

    static async fetchLeadOffers(leadId?: number, fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch,
                leadId
            },
            method: 'post',
            url: `${BASE_URL}/offers/fetch-lead-offers`,
        }
        const response = await axios.request<OfferModel[]>(config)
        return response.data
    }

    static async fetchOfferModel(offerId?: number) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                offerId,
            },
            method: 'post',
            url: `${BASE_URL}/offers/fetch-model`,
        }
        const response = await axios.request<OfferModel>(config)
        return response.data
    }

    static async deleteServiceTask(serviceId: number) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                serviceId,
            },
            method: 'delete',
            url: `${BASE_URL}/offers/delete-service-task`,
        }
        const response = await axios.request<any>(config)
        return response.data
    }

}