import type {InvoiceStatusDetail} from "~/types/model/invoice";

export const useInvoiceCheck = () => {
    const statues = () => {
        const statusMap = useState<any>(
            'statusInvoiceMap',
            () => {
                return {}
            }
        )

        // @ts-ignore
        const status = useState<InvoiceStatusDetail[]>('statusInvoices', () => [
            {
                title: 'issued',
                value: 'issued',
                color: 'indigo',
                icon: 'mdi-tag-check'
            },
            {
                title: 'adjusted',
                value: 'adjusted',
                color: 'orange-lighten-2',
                icon: 'mdi-tag-edit'
            },
            {
                title: 'voided',
                value: 'voided',
                color: 'red-accent-2',
                icon: 'mdi-tag-remove-outline'
            },
            // {
            //     value: 'submit',
            //     color: 'indigo',
            //     icon: 'mdi-progress-upload'
            // },
            // {
            //     value: 'send',
            //     color: 'orange-lighten-2',
            //     icon: 'mdi-send-outline'
            // },
            // {
            //     value: 'return',
            //     color: 'red-accent-2',
            //     icon: 'mdi-undo-variant'
            // },
            // {
            //     value: 'rejected',
            //     color: 'red-darken-4',
            //     icon: 'mdi-close-octagon-outline'
            // },
            // {
            //     value: 'overdue',
            //     color: 'deep-orange-lighten-1',
            //     icon: 'mdi-calendar-question'
            // },
            // {
            //     value: 'paid',
            //     color: 'green',
            //     icon: 'mdi-check-decagram-outline'
            // }
        ]);
        status.value.forEach((st: any) => {
            statusMap.value[st.value] = st
        })
        return status
    };
    const paymentStatues = () => {
        const statusMap = useState<any>(
            'statusPaymentMap',
            () => {
                return {}
            }
        )

        // @ts-ignore
        const status = useState<InvoiceStatusDetail[]>('statusPayments', () => [
            {
                title: 'pendingPayment',
                value: 'pending',
                color: 'indigo',
                icon: 'mdi-clipboard-outline'
            },
            {
                title: 'partiallyPaid',
                value: 'partially_paid',
                color: 'orange',
                icon: 'mdi-clipboard-clock-outline'
            },

            {
                title: 'voidedPayment',
                value: 'voided',
                color: 'red',
                icon: 'mdi-clipboard-remove-outline'
            },
            {
                title: 'overDueDate',
                value: 'overdue',
                color: 'orange',
                icon: 'mdi-calendar-alert'
            },
            {
                title: 'paid',
                value: 'paid',
                color: 'green',
                icon: 'mdi-clipboard-check-outline'
            },

        ]);
        status.value.forEach((st: any) => {
            statusMap.value[st.value] = st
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

    const createPaymentInvoice = async (body: any) => {
        return await useAuthFetch<any>('/api/pos_v2/payment/invoice_create', {body, method: 'post'});
    }

    return {
        statues,
        paymentStatues,
        createInvoice,
        findById,
        createPaymentInvoice
    }
}