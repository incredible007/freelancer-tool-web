export enum StageTypes {
    LEAD = 'LEAD',
    OFFER = 'OFFER',
    INVOICE = 'INVOICE',
    ORDER = 'ORDER',
    TASK = 'TASK'
}

export const localizedStageType = (value?: string) => {
    switch (value) {
        case StageTypes.LEAD: return 'Лид'
        case StageTypes.OFFER: return 'Предложение'
        case StageTypes.INVOICE: return 'Счет'
        case StageTypes.ORDER: return 'Заказ'
        case StageTypes.TASK: return 'Задача'
    }
}