export enum LeadTabs {
    INFO = 'INFO',
    INVOICES = 'INVOICES',
    OFFERS = 'OFFERS',
    FILES = 'FILES',
    NOTES = 'NOTES',
    TASKS = 'TASKS'
}

export const localizedApplicantTypes = (value?: string) => {
    switch (value) {
        case LeadTabs.INFO: return 'Общее'
        case LeadTabs.INVOICES: return 'Счета'
        case LeadTabs.OFFERS: return 'Предложения'
        case LeadTabs.FILES: return 'Файлы'
        case LeadTabs.NOTES: return 'Заметки'
        case LeadTabs.TASKS: return 'Задачи'
    }
}

export const leadTabsArr = Object.values(LeadTabs)
    .map(t => (
            {
                type: t,
                localize: localizedApplicantTypes(t)
            }
        )
    )