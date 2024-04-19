export interface Header {
    title: string;
    key: string;
    value?: string;
    width?: number;
    maxWidth?: string;
    minWidth?: string;
    align?: 'start' | 'center' | 'end';
    sortable?: boolean;
}

