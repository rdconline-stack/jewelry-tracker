import type {Product} from "~/types/inventory";
import type {Invoice, InvoiceStatus, MaterialRate, TimelineInvoice} from "~/types/pos";
import type {PaginatedData} from "~/types/pagination";

const invoiceStatus: InvoiceStatus[] = [
    {
        value: 'submit',
        color: '#FFE0B2',
        icon: 'mdi-progress-upload'
    },
    {
        value: 'send',
        color: '#FFB74D',
        icon: 'mdi-send-outline'
    },
    {
        value: 'return',
        color: '#FF5252',
        icon: 'mdi-undo-variant'
    },
    {
        value: 'rejected',
        color: '#B71C1C',
        icon: 'mdi-close-octagon-outline'
    },
    {
        value: 'overdue',
        color: '#FF7043',
        icon: 'mdi-calendar-question'
    },
    {
        value: 'paid',
        color: '#4CAF50',
        icon: 'mdi-check-decagram-outline'
    }
]

export const usePOS = () => {

    const list = async (filter: any) => {
        return await useAuthFetch<Product[]>(
            '/api/inventory/item/list',
            {key: 'pos', params: filter}
        );
    }

    const listInvoice = async (filter: any) => {
        return await useAuthFetch<Invoice[]>(
            '/api/pos/invoice/list',
            {
                key: 'Invoice',
                params: filter
            }
        )
    }
    const submit = async (body: Invoice) => {
        return await useAuthFetch<Invoice>(
            '/api/inventory/', {
                method: 'post',
                body
            }
        )
    }
    const materialColor = (code: string) => {
        if (code === 'k' || code === 'K') {
            return 'orange-darken-3'
        } else if (code === 's' || code === 'S') {
            return 'grey'
        } else {
            return ''
        }
    };
    const colorUpDown = (value: number) => {
        if (value > 0) {
            return 'success'
        } else {
            return 'error'
        }
    }
    const materialRates = async () => {
        const materialState = useState<MaterialRate[]>('materialRateState', () => {
            return []
        })
        return await useAuthFetch(
            '/api/pos/material/list',
            {key: 'pos'}
        );
    }
    const upsertMaterial = async (body: any) => {
        return await useAuthFetch<any>(
            '/api/pos/material/upsert',
            {body, method: 'put'}
        );
    }
    const statusInvoice = () => {
        const status = useState<InvoiceStatus[]>('invoiceStatus', () => invoiceStatus);
        const statusMap = useState<any>('invoiceStatusMap', () => {
            return {}
        });
        invoiceStatus.forEach((e: InvoiceStatus) => {
            statusMap.value[e.value] = e;
        })
        return status.value;
    }
    const invoiceById = async (filter: { id: number }) => {
        return await useAuthFetch<Invoice>(
            '/api/pos/invoice/find_by_id',
            {
                key: 'invoice',
                params: filter
            }
        )
    }
    const recordById = async (filter: { id: number }) => {
        return await useAuthFetch<TimelineInvoice[]>(
            '/api/pos/invoice/record_by_id',
            {
                key: 'invoice',
                params: filter
            }
        )
    };

    //list any stock for sale
    const listJWFromCast = async (filter: any) => {
        return await useAuthFetch<PaginatedData<any>>('/api/pos/stock/cast_jw_list', {
            params: filter,
            method: 'GET'
        })
    }
    const customerRemainPayment = async (id: number) => {
        return await useAuthFetch('/api/sale/customer/remain_payment', {
            params: {
                customerId: id
            },
            method: 'GET',
        })
    }

    const init = async () => {
        return await Promise.all([
            useAuthFetch('/api/pos/material/list'),
        ])
    }
    const createInvoice = async (body: any) => {
        return await useAuthFetch('/api/sale/invoice/create', {
            method: 'POST',
            body
        })
    }
    return {

        submit,
        list,
        listInvoice,
        materialColor,
        colorUpDown,
        materialRates,
        upsertMaterial,
        statusInvoice,
        invoiceById,
        recordById,
        init,

        listJWFromCast,
        customerRemainPayment,
        createInvoice,
    }
}