import axios, {AxiosRequestConfig} from "axios";
import {axiosInstance, BASE_URL} from "@/data";
import {ClientModel} from "@/data/models/client.model";
import {EntityTypes} from "@/data/enums/entity-types";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";

export class CustomFieldTemplatesRepository {

    static async fetchTemplateFields(type?: EntityTypes) {
        const config: AxiosRequestConfig = {
            headers: {
            },
            data: {
                type
            },
            method: 'post',
            url: `${BASE_URL}/custom-field-templates/fetch`,
        }
        const response = await axiosInstance.request<CustomFieldTemplateModel[]>(config)
        return response.data
    }
}