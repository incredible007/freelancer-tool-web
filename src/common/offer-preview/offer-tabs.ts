export enum OfferTabs {
    INFO = 'INFO',
    INVOICES = 'INVOICES',
    FILES = 'FILES',
    NOTES = 'NOTES',
    TASKS = 'TASKS'
}

export const localizedOfferTabs = (value?: string) => {
    switch (value) {
        case OfferTabs.INFO: return 'Общее'
        case OfferTabs.INVOICES: return 'Счета'
        case OfferTabs.FILES: return 'Файлы'
        case OfferTabs.NOTES: return 'Заметки'
        case OfferTabs.TASKS: return 'Задачи'
    }
}

export const offerTabsArr = Object.values(OfferTabs)
    .map(t => (
            {
                type: t,
                localize: localizedOfferTabs(t)
            }
        )
    )