import type {Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";

export type GemTableData = {
    id: number;
    remark? : string;
    description? :string | null;
    details: GemItem[];
    quantity: number;
    weight: number;
} & Util & Jewellery;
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
    weightCT: number |null;
    quantity: number | null;
}