export interface Header {
    title: string;
    key: string;
    value?: any;
    width?: number;
    maxWidth?: string;
    minWidth?: string;
    align?: 'start' | 'center' | 'end';
    sortable?: boolean;
    fixed?: boolean;
}

export type ActionButton = {
    title: string;
    icon?: string;
    color?: 'indigo' | 'error' | 'success'
    showBadge?: boolean;
    onClick(): void;
}