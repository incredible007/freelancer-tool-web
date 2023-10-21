import {FetchDto} from "@/data/dto/fetch.dto";
import axios, {AxiosRequestConfig} from "axios";
import {BASE_URL} from "@/data";
import {BankDetailModel} from "@/data/models/bank-detail.model";
import {LoginDto} from "@/data/dto/login.dto";
import {SuccessLoginResponseDto} from "@/data/dto/success-login.dto";

export class AuthRepository {

    static async login(dto: LoginDto) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'post',
            url: `${BASE_URL}/auth/login`,
        }
        const response = await axios.request<SuccessLoginResponseDto>(config)
        return response.data
    }
}