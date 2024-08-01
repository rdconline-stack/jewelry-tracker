import type {MaterialLevel, Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";

type Customer = {
    group: string;
    fullName: string;
    phone?: string;
    parentCustomer?: Customer;
}

export type ObtainableItem = {
    resource: 'Inventory' | 'Labor'
    laborCost: number;
    orderNumber?: string;
    customer?: Customer;
    startDate?: string;
    endDate?: string;
} & Util & Jewellery & MaterialLevel;
