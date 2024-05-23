export const colorize = (itemValue: any) => {
    return (ctx: any) => {
        const v = itemValue.labels[ctx.parsed.x];
        return v < 5 ? '#FFE0B2'
                    : v < 12 ? '#C5E1A5'
                        : '#0358B6';
    };
};

export function adjustRadiusBasedOnData(ctx: any) {
    const v = ctx.parsed.y;
    return v < 10 ? 5
        : v < 25 ? 7
            : v < 50 ? 9
                : v < 75 ? 11
                    : 15;
}

export const sampleStaffs: string[] = ['ថៃ', 'ថេង', 'គីមហាប់', 'ទេព', 'លីម', 'ណែត', 'ម៉ារ៉ាឌី', 'ហៀប', 'រុន', 'ម៉េងទាង', 'ឡុង', 'សៅវឌី', 'ហេង', 'សុវណ្ណះ', 'រ៉េត', 'លាងលី', 'ធី', 'ចន្ថា', 'សិដ្ឋ', 'ដេត', 'សុផាណាល់', 'រស្មី', 'សំណាង', 'សំណាង', 'ចក', 'ភក្តី'];
export const sampleActiveStaffs: string[] = ['ថៃ', 'ថេង', 'គីមហាប់', 'ទេព', 'លីម', 'ណែត'];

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
}
export type MainStaff = Omit<Staff, 'entryId' | 'materialCode' | 'netLevel'>;

type Util = {
    index?: number;
    createdBy?: number;
    createdAt?: string;
    updatedBy?: number;
    updatedAt?: string;
}

type Weight = {
    weightInit: number;
    weightSpare: number;
    weightJeweller: number;
    weightUpdate: number | null;
}

type Entry = {
    categoryId: number;
    entryId: number;
    entryNumber: string;
    materialCode: string | null;
    netLevel: number | null;
    photoUrls: string[];
    jewelryIds?: number[];
    jewellerIds?: number[];
    remain: number;
    return: number;
};

export type EntryWithWeight = Entry & Weight & Util;


