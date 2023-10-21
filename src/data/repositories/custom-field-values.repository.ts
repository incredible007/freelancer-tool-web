import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";

export class CustomFieldValuesRepository {

    static async updateCustomFieldValuesOrder(dto: UpdateCustomFieldValueDto[]) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                dto
            },
            method: 'put',
            url: `${BASE_URL}/custom-field-values/update-order`,
        }
        const response = await axiosInstance.request<CustomFieldValueModel[]>(config)
        return response.data
    }

}