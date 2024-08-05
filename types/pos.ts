import type { Util} from "~/types/type";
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
    materialCode: string;
    bid: number;
    bidPercent: number;
    ask: number;
    askPercent: number;
}

type InvoiceProgress = 'start' |  'paid'

export type Invoice = {
    customerId: number | null;
    status: InvoiceProgress;
    description: string | null;
    details: CartItem[];
} & Util;
export type CartItem = {
    laborCost: number | null;
    materialRate: number | null;
    quantity: number | null
} & Omit<Product, 'createdBy' | 'createdAt' | 'quantity'>

