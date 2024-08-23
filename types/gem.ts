import type {Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";

export type GemTableData = {
    id: number;
    remark?: string;
    description?: string | null;
    details: GemItem[];
    quantity: number | null;
    weight: number | null;
    isCounted: boolean;
    prepareUrl?: string;
} & Util & Jewellery;
type resourceStone = 'stock' | 'customer' | 'unknown'
export type GemItem = {
    shape: string;
    width: number;
    length: number;
    weightCT: number;
    quantity: number;
}
export type GemSubmitData = {
    shape?: string | null;
    width: number | null;
    length: number | null;
    weightCT: number | null;
    quantity: number | null;
}
export type CountedItem = {
    stoneTypeId: number | null;
    countedQuantity: number | null;
    countedWeightL: number | null;
    countedWeightCT: number | null;
    resource: resourceStone | null;
} & GemItem;