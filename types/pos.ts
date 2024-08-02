import type {MaterialLevel, Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";


export function resourceColor(resource: string) {
    if (resource === 'Inventory') {
        return 'success'
    }
    return ''
}

export type Customer = {
    group: string;
    fullName: string;
    phone?: string;
    parentCustomer?: Customer | null;
}

export type ObtainableItem = {
    categoryId: number;
    title: string,
    resource: 'Inventory' | 'Labor'
    laborCost: number;
    orderNumber?: string;
    customer?: Customer;
    startDate?: string;
    endDate?: string;
    quantity: number | null;
    weight: number;
} & Util & Jewellery & MaterialLevel;
