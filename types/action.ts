export interface Action {
    title: string;
    icon: string;
    disableState?: string;
    enableState?: string;
    showState?: string;
    coverState?: string;
    onChange(item: any): void;
}