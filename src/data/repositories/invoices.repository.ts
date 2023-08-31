import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {InvoiceModel} from "@/data/models/invoice.model";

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
        const response = await axios.request<InvoiceModel[]>(config)
        return response.data
    }

}