import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {StageModel} from "@/data/models/stage.model";

export class StagesRepository {

    static async fetchStages(dto?: FetchDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                fetch
            },
            method: 'post',
            url: `${BASE_URL}/stages/fetch`,
        }
        const response = await axiosInstance.request<StageModel[]>(config)
        return response.data
    }
}