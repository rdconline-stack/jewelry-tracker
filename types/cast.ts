import type {IntRange} from "~/types/util";
import type {MaterialLevel, Profile, Util} from "~/types/type";
import type {Jewellery} from "~/types/jewelry";

type Cast = {
    remark: IntRange<0, 100>;
    entryNumber: string;
    status: string;
    totalCut: IntRange<0, 50>;
    totalBroken: IntRange<0, 50>;
    totalCount: IntRange<0, 50>;
    isClosed: boolean;
    isClosable: boolean;
    createdByProfile: Profile | null
}

type Weight = {
    weightWax: number | null;
    weightEstimate: number | null;
    weightActual: number | null;
    weightDebris: number | null;
    weightResult: number | null;
    weightClean: number | null;
    weightShake: number | null;
    weightRoot: number | null;
    weightJewelry: number | null;
    weightRemnant?: number | null;
    weightJewelryCut?: number | null;
    weightCutBalance?: number | null;
    actualNetLevel?: number | null;
}

type Wax = {
    type: 'cast' | 'manually' | null
    details: number[];
    remark?: IntRange<0, 100> | null;
    photoUrls: string | null;
    weightWax: number | null;
    weightEstimate: number | null;
    note?: string | null;
}
export type CastDetail = Jewellery & Util & MaterialLevel & {
    remark?: IntRange<0, 100> | null;
    entryNumber?: string;
    castId: number;
    status: string;
    jewelryCategoryId: number;
    samplePhotos: string[] | string | null;
    weightResult: number | null;
    deadline?: string;
}
export type WaxSubmit = Wax & MaterialLevel;
export type ListCast = Cast & Weight & Util & MaterialLevel & { id: number, completedAt?: string };
export type AcceptItem = Omit<Weight & {
    photoUrls?: string | null;
    note?: string | null;
    id: number | null;
    status: string;
    castDate?: string | null;
}, 'weightWax'>
export type EstimateItem = MaterialLevel & {
    factor: number
}