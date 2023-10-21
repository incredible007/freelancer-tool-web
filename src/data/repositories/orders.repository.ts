import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {ClientModel} from "@/data/models/client.model";
import {FetchDto} from "@/data/dto/fetch.dto";
import {OrderModel} from "@/data/models/order.model";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";
import {UpdateOrderDto} from "@/data/dto/orders/update-order.dto";

export class OrdersRepository {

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
        const response = await axiosInstance.request<ClientModel[]>(config)
        return response.data
    }

    static async fetchOrders(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/orders/fetch`,
        }
        const response = await axiosInstance.request<OrderModel[]>(config)
        return response.data
    }

    static async createOrder(dto: CreateOrderDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/orders/create`,
        }
        const response = await axiosInstance.request<OrderModel>(config)
        return response.data
    }

    static async updateOrder(dto: UpdateOrderDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                ...dto
            },
            method: 'post',
            url: `${BASE_URL}/orders/update`,
        }
        const response = await axiosInstance.request<OrderModel>(config)
        return response.data
    }

    static async destroyOrders(leadsId: number[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                leadsId: leadsId
            },
            method: 'delete',
            url: `${BASE_URL}/orders/delete-orders`,
        }
        const response = await axiosInstance.request(config)
        return response.data
    }

}