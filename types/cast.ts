import type {IntRange} from "~/types/util";
import type {MaterialLevel, Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";

type Cast = {
    number: IntRange<1, 99>;
    entryNumber: string;
    status: string;
    totalCut: IntRange<0, 50>;
    totalCount: IntRange<0, 50>;
}

type Weight = {
    weightWax: number | null;
    weightEstimate: number | null;
    weightActual: number | null;
    weightResult: number | null;
    weightClean: number | null;
    weightShake: number | null;
    weightRoot: number | null;
    weightJewelry: number | null;
}

type Wax = {
    type: 'byCast' | 'byManually' | null
    castDetails: number[];
    remark: IntRange<0, 100> | null;
    photoUrls: string | null;
    weightWax: number | null;
    weightEstimate: number | null;
    note?: string | null;
}
export type CastDetail = Jewellery & Util & MaterialLevel & {
    castId: number;
    status: string;
    weightInit: number | null
}
export type WaxSubmit = Wax & MaterialLevel;
export type ListCast = Cast & Weight & Util & MaterialLevel & { id: number };
export type AcceptItem = Omit<Weight & {
    photoUrls?: string | null;
    note?: string | null;
}, 'weightWax' | 'weightJewelry'>
export type EstimateItem = MaterialLevel & {
    factor: number
}