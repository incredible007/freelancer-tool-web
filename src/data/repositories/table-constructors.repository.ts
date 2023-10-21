import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {TableConstructorModel} from "@/data/models/table-constructor.model";

export class TableConstructorsRepository {

    static async fetchConstructors() {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
            },
            method: 'get',
            url: `${BASE_URL}/table-constructors/fetch`,
        }
        const response = await axiosInstance.request<TableConstructorModel[]>(config)
        return response.data
    }

}