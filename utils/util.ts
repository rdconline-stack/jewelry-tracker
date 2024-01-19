export type User = {
    id: number;
    firstName: string;
    lastName: string;
    role: string;
    avatarUrl?: string;
}

export type Jewelry = {
    code: string;
    orderInvoice?: string;
    size?: string;
    grade?: string;
    avatarUrl?: string;
    weightUnit: number;
    weightUpdate?: number;
    materialCode: string;
    netLevel: number;
}