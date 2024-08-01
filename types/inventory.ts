import type {Util} from "~/types/type";
import type {IntRange} from "~/types/util";

export type InventoryType = {
    id: number,
    title: string,
    color: string,
    description?: string;
    weightStrict?: boolean;
    quantityStrict?: boolean;
}
export type InventoryCategory = {
    id: number;
    title: string,
    color?: string,
    description?: string;
    typeId?: number;
}
export type InventoryMovement = {
    id: number,
    status: 'Imported' | 'Exported' | 'POS',
    invoiceNumber: string | null,
    photoUrls: string | null,
    quantity: number,
    weight: number,
    description?: string | null
} & Util;
type InventoryItem = {
    id: number;
    typeId: number | null;
    categoryId: number | null;
    title: string;
    code?: string | null;
    avatarUrl?: string | null;
    photoUrls?: string | null;
    color?: string | null;
    quantity: number;
    weight: number;
    materialCode?: string | null;
    netLevel?: IntRange<1, 100> | null,
    description?: string | null;
}
export type Product = InventoryItem & Util;