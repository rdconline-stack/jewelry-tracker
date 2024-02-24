export interface ResponseData<T> {
    errorCode: string;
    message: string;
    data: T;
}