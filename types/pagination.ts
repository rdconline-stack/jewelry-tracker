export interface Pagination {
    page: number;
    limit: number;
    offset: number;
    totalRecord: number;
    totalPage: number;
}

export interface PaginatedData<T> {
    records: T[]
    pagination: Pagination;
    summary: any,

    [key: string]: any

}