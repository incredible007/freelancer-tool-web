import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {InvoiceModel} from "@/data/models/invoice.model";
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";

export class InvoicesRepository {

    static async fetchInvoices(fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/invoices/fetch`,
        }
        const response = await axiosInstance.request<InvoiceModel[]>(config)
        return response.data
    }

    static async createInvoice(dto: CreateInvoiceDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/invoices/create`,
        }
        const response = await axiosInstance.request<InvoiceModel>(config)
        return response.data
    }

    static async fetchLeadInvoices(leadId?: number, fetch?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch,
                leadId
            },
            method: 'post',
            url: `${BASE_URL}/invoices/fetch-lead-invoices`,
        }
        const response = await axiosInstance.request<InvoiceModel[]>(config)
        return response.data
    }

}