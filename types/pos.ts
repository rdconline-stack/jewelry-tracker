import type {Profile, Util} from "~/types/type";
import type {Product} from "~/types/inventory";


export const colorQuantity = (quantity: number) => {
    if (quantity <= 0) {
        return 'error'
    }
    return 'indigo'
}
export type Customer = {
    group: string;
    fullName: string;
    phone?: string;
    parentCustomer?: Customer | null;
}

export type MaterialRate = {
    title: string | null
    materialCode: string;
    bid: number;
    bidPercent: number;
    ask: number;
    askPercent: number;
    updatedAt?: string | null
}
export type InvoiceStatus = {
    value: InvoiceProgress;
    color: string;
    icon: string;
}
type InvoiceProgress = 'send' | 'pending' | 'paid' | 'overdue' | 'rejected' | 'return';
export type Invoice = {
    id?: number | null;
    number: string | null;
    customerId: number | null;
    status: InvoiceProgress | null;
    description: string | null;
    details: CartItem[];
    total?: number | null;
    discount?: number | null;
    prePaid?: number | null;
} & Util;
export type CartItem = {
    laborCost: number | null;
    materialRate: number | null;
    quantity: number | null
} & Omit<Product, 'createdBy' | 'createdAt' | 'quantity'>

export type TimelineInvoice = {
    status: InvoiceProgress;
    detail: any | null;
} & Util;