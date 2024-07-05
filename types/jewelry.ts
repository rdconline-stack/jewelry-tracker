interface Jewelry {
    id?: number | null;
    categoryId: number | null;
    samplePhotos: string[] | string | null;
    avatarUrl?: string | null;
    code?: string | null;
    color?: string | null;
    tags?: string[];
    size?: string | null;
    grade?: string | null;
    materialCode: string | null;
    netLevel: number | null;
    initWeight: number | null;
    customerId: number | null;
    description: string | null;
}

export type Jewellery = {
    id: number,
    jewelryCode: string,
    designCode: string,
    grade: string | null,
    orderNumber: string,
    parentCode: string | null,
    avatarUrl: string,
    customerId: number,
    size: string | null,
    designAvatarUrl: string,
}