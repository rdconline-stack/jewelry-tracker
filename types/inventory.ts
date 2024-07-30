import type {Util} from "~/types/type";
import type {IntRange} from "~/types/util";

type InventoryType = {
    id: number,
    title: string,
    color: string,
    description?: string;
    weightStrict?: boolean;
    quantityStrict?: boolean;
}
type InventoryCategory = {
    title: string,
    color: string,
    description?: string;
    typeId?: number;
}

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