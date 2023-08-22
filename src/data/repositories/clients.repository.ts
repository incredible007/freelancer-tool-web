import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {LeadModel} from "@/data/models/lead.model";
import {ClientModel} from "@/data/models/client.model";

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
        const response = await axios.request<ClientModel[]>(config)
        return response.data
    }
}