type InvoiceStatus = {
    title: string,
    icon: string,
    value: string,
    color: string,
}

export const invoiceSampleStatuses: InvoiceStatus[] = [
    {
        title: 'មិនទាន់ទូទាត់',
        icon: 'mdi-cash-clock',
        value: 'created',
        color: '',
    },
    {
        title: 'ទូទាត់រួច',
        icon: 'mdi-cash-check',
        value: 'paid',
        color: 'light-green'
    },
    {
        title: 'លុប',
        icon: 'mdi-delete-variant',
        value: 'deleted',
        color: 'red'
    }
]