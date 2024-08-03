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
    movementType: string,
    invoiceNumber: string | null,
    avatarUrl: string | null,
    quantity: number,
    weight: number,
    earlyQuantity: number,
    earlyWeight: number,
    movementDescription?: string | null
} & Util;
type InventoryItem = {
    itemId: number;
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
    netLevel?: IntRange<1, 101> | null,
    description?: string | null;
}
export type Product = InventoryItem & Util;