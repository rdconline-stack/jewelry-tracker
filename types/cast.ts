import type {IntRange} from "~/types/util";
import type {MaterialLevel, Util} from "~/types/type";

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
    weightShake:number | null;
    weightRoot: number | null;
    weightJewelry: number | null;
}
export type ListCast = Cast & Weight & Util & MaterialLevel;