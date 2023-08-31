import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {BankDetailModel} from "@/data/models/bank-detail.model";

export class BankDetailsRepository {

    static async fetchBankDetails(fetch: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/bank-details/fetch`,
        }
        const response = await axios.request<BankDetailModel[]>(config)
        return response.data
    }

    static async searchBankDetails(searchValue: string) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            params: {
                searchValue
            },
            method: 'get',
            url: `${BASE_URL}/bank-details/search`,
        }
        const response = await axios.request<BankDetailModel[]>(config)
        return response.data
    }

}