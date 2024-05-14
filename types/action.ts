export interface Action {
    title: string;
    icon: string;
    disableState?: string;
    enableState?: string;
    showState?: string;
    coverState?: string | undefined;
    onChange(item: any): void;
}