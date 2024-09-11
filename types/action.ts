export interface Action {
    title: string;
    icon: string;
    color?: 'success' | 'indigo' | 'error' | 'warning',
    disableState?: string;

    disable?(item: any): boolean;

    enableState?: string;

    enable?(item: any): boolean;

    showState?: string;
    coverState?: string | undefined;

    onChange(item: any): void
}

export interface GroupAction<T> {
    title: string;
    icon: string;
    color?: 'primary' | 'success' | 'warning' | 'error';
    devOnly?: boolean;

    disable?(item: T): boolean | undefined;

    enable?(item: T): boolean | undefined;

    show?(item: T): boolean | undefined;

    cover?(item: T): boolean | undefined;

    onChange(item: T): void
}