import moment from "moment";

export const prettyDateTime = (date?: Date): string => {
    return moment(date).format("DD.MM.yyyy HH:mm")
}

export const prettyDate = (date?: Date): string => {
    return moment(date).format("DD.MM.yyyy")
}