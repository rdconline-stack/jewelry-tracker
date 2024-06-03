import type {Util, Customer, Weight, Entry, Jewelry ,Staff} from './type'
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
export type ReportState = 'dashboard' | 'entry' | 'staff' | 'jewelry';

export type MainStaff = Omit<Staff, 'entryId' | 'materialCode' | 'netLevel'>;

export type EntryWithWeight = Entry & Weight & Util;

export type JewelryDetail = Jewelry & Weight & Util & Customer;

