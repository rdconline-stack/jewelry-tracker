import type {InvoiceStatusDetail} from "~/types/model/invoice";

export const useInvoiceCheck = () => {
    const statues = () => {
        const statusMap = useState(
            'statusInvoiceMap',
            () => {
            }
        )

        const status = useState<InvoiceStatusDetail[]>('statusInvoices', () => [
            {
                value: 'submit',
                color: 'indigo',
                icon: 'mdi-progress-upload'
            },
            {
                value: 'send',
                color: 'orange-lighten-2',
                icon: 'mdi-send-outline'
            },
            {
                value: 'return',
                color: 'red-accent-2',
                icon: 'mdi-undo-variant'
            },
            {
                value: 'rejected',
                color: 'red-darken-4',
                icon: 'mdi-close-octagon-outline'
            },
            {
                value: 'overdue',
                color: 'deep-orange-lighten-1',
                icon: 'mdi-calendar-question'
            },
            {
                value: 'paid',
                color: 'green',
                icon: 'mdi-check-decagram-outline'
            }
        ]);
        status.value.forEach(st => {
            // statusMap.value[st.value] = st
        })
        return status
    };
    const createInvoice = async (body: any) => {
        return await useAuthFetch<any>('/api/pos_v2/create', {body, method: 'post'});
    }
    const findById = async (id: number): Promise<any> => {
        return await useAuthFetch<any>('/api/pos_v2/find_by_id', {
            params: {
                id
            }
        });
    };

    return {
        statues,
        createInvoice,
        findById
    }
}