export interface PaginatedData<T> {
    records: T[]
    pagination: Pagination;
}
export interface Pagination{
    page: number;
    limit: number;
    offset: number;
    totalRecord: number;
    totalPage: number;
}