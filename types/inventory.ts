import type {Util} from "~/types/type";
import type {IntRange} from "~/types/util";


interface InventoryBranch {
    code: string;
    title: string;
    description: string;
}


interface InventoryItemMaterial {
    branch: InventoryBranch;
    categoryId: number | null;
    title: string;
    code?: string | null;
    avatarUrl?: string | null;
    photoUrls?: string | null;
    quantity: number;
    weight: number;
    materialCode?: string | null;
    netLevel?: IntRange<1, 101> | null,
    description?: string | null;
}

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
export type Product = Util;