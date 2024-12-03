export type InvoiceStatus = 'submit' | 'send' | 'paid' | 'overdue' | 'rejected' | 'return' | string;

export type InvoiceStatusDetail = {
    title: string;
    icon: string;
    value: InvoiceStatus
}

export type Invoice = {
    id: number;
    customerId: number;
    status: InvoiceStatus;
    description: string;
    details: InvoiceItem[];
    total: number;
    discount: number;
    prePaid: number;
};


export type InvoiceItem = {
    id: number;
    invoiceId: number;
    description: string;
    unitPrice: number;
    quantity: number;
    totalPrice: number;
}

export type InvoiceItemComponent = {
    id: number;
    invoiceItemId: number;
    description: string;
    componentType: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export type InvoiceItemDetail = {
    id: number;
    invoiceItemId: number;
    sku: string;
    ski: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    metadata: string;
}

