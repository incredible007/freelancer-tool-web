import axios from "axios";

export const BASE_URL = process.env.NODE_ENV === 'development' ? 'http://localhost:33000/api' : 'https://ftool.stardevsoft.ru/api'


export const axiosInstance = axios.create({
    headers: {
        common: {
            Authorization: typeof window !== 'undefined' ? `Bearer ${localStorage.getItem('TOKEN')}` : undefined,
        },
    },
})