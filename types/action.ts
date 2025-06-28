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

export interface ActionEntry<T> {
    title: string;
    icon: string;
    color?: 'success' | 'primary' | 'error' | 'warning',

    disable(item?: T, category?: any): boolean;

    enable(item?: T, category?: any): boolean;

    onChange(item: T): void
}

export interface GroupAction<T> {
    title: string;
    icon: string;
    color?: 'primary' | 'success' | 'warning' | 'error';
    devOnly?: boolean;

    disable?(item?: T): boolean | undefined;

    enable?(item?: T): boolean | undefined;

    show?(item?: T): boolean | undefined;

    cover?(item?: T): boolean | undefined;

    onChange(item: T): void
}

export interface GroupsAction<T> {
    title: string;
    color: 'indigo' | 'error' | 'warning' | 'success' | string,
    icon?: string;
    type?: 'subheader' | 'divider' | undefined

    disable(item: T): boolean;

    show(item: T): boolean;

    onClick(item: T): T;

}