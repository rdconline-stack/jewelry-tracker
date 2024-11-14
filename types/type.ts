import type {IntRange} from "~/types/util";

export type Header = {
    title?: string;
    key: string;
    value?: any;
    width?: number;
    maxWidth?: string;
    minWidth?: string;
    align?: Align;
    sortable?: boolean;
    fixed?: boolean;
    filter?: () => any;
    children?: Header[],
}
type Align = 'start' | 'center' | 'end' | string;
export type ActionButton = {
    title: string;
    icon?: string;
    color?: 'indigo' | 'error' | 'success' | 'warning';
    value?: string;
    showBadge?: boolean;
    onClick(): void;
}
export type Util = {
    index?: number;
    createdBy: number | null;
    createdAt: string | null;
    updatedBy?: number | null;
    updatedAt?: string | null;
    createdByProfile?: Profile | null;
    updatedByProfile?: Profile | null;
};
export type Customer = {
    customerGroup: string;
    customerName: string;
}

export type Weight = {
    weightInit: number;
    weightSpare: number;
    weightJeweller: number;
    weightUpdate: number | null;
    weightLoss: number | null;
}

export type Entry = {
    categoryId: number;
    entryId: number;
    entryNumber: string;
    materialCode: string | null;
    netLevel: number | null;
    photoUrls: string[];
    jewelryIds?: number[];
    jewellerIds?: number[];
    remain: number;
    add: number;
    loss?: number;
};

export type Jewelry = {
    id: number;
    avatarUrl: string;
    photoUrl: string;
    jewelryCode?: string;
    entryId: number;
    categoryId: number;
    entryNumber: string;
    materialCode: string;
    code: string;
    parentCode: string;
    netLevel: number;
    grade?: string;
    size?: string;
    jewellerIds?: number[];
    remarks?: string;
    referenceManufacturing: string | null,
};
export type Staff = {
    index: number;
    jewellerId: number;
    entryId: number;
    materialCode: string,
    netLevel: number;
    weight: number;
    debris: number;
    loss: number;
    jewelryIds?: number[];
};
export type MaterialLevel = {
    materialCode: string | null;
    netLevel: IntRange<0, 101> | null;
}
export type Profile = {
    coverbackground: string | null;
    dob?: string | null;
    firstname: string | null
    lastname: string | null
    nid?: string | null;
    phones?: string[] | null
    sex?: string | null
}

export type JewellerReport = {
    jewellerId?: number;
    totalCount: number;
    totalProgress: number;
    totalWeightAdded: number;
    totalWeightInit: number;
    totalWeightRemaining: number;
    totalWeightUpdate: number;
    totalWeightLoss: number;
    totalLossNet: number;
}
export type JewelryStage = {
    stage: string;
    stageStatus: string;
    count: number
}
export type EntryReport = {
    categoryId: number;
    isClosed: boolean;
    entryCount: number;
    weightInit: number;
    jewelryCount: number;
    unfinishedJewelryCount: number;
    weightUpdate: number;
    weightRemaining: number;
    weightLoss: number;
}

export type Spread<T1, T2> = T1 & Omit<T1, keyof T2>
