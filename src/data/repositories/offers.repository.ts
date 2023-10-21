import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {OfferModel} from "@/data/models/offer/offer.model";
import {OfferCommentModel} from "@/data/models/offer/offer-comment.model";
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";
import {OfferItemModel} from "@/data/models/offer/offer-item.model";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";
import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";

export class OffersRepository {

    static async updateOfferItem(dto: UpdateOfferItemDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/update-offer-item`,
        }
        const response = await axiosInstance.request<OfferItemModel>(config)
        return response.data
    }

    static async updateOfferSubItemsOrder(dto: UpdateOfferSubItemDto[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/update-offer-sub-items-order`,
        }
        const response = await axiosInstance.request<OfferItemModel[]>(config)
        return response.data
    }

    static async updateOfferItemsOrder(dto: UpdateOfferItemDto[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/update-offer-items-order`,
        }
        const response = await axiosInstance.request<OfferItemModel[]>(config)
        return response.data
    }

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
        const response = await axiosInstance.request<OfferModel[]>(config)
        return response.data
    }

    static async createServiceTask(dto: CreateOfferItemDto, offerId?: number) {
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
        const response = await axiosInstance.request<OfferItemModel>(config)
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
        const response = await axiosInstance.request<OfferModel[]>(config)
        return response.data
    }

    static async createOffer(dto: CreateOfferDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/create`,
        }
        const response = await axiosInstance.request<OfferModel>(config)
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
        const response = await axiosInstance.request<OfferModel>(config)
        return response.data
    }

    static async createComment(dto: CreateOfferCommentDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/offers/create-comment`,
        }
        const response = await axiosInstance.request<OfferModel>(config)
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
        const response = await axiosInstance.request<OfferCommentModel[]>(config)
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
        const response = await axiosInstance.request(config)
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
        const response = await axiosInstance.request<OfferModel[]>(config)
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
        const response = await axiosInstance.request<OfferModel>(config)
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
        const response = await axiosInstance.request<any>(config)
        return response.data
    }

}