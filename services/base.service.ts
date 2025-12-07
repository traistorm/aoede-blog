// services/BaseService.ts
import { from, map, catchError, throwError, retry } from 'rxjs';
import axiosInstance from './axiosInstance';

export class BaseService<T> {
    constructor(protected baseUrl: string) {}

    protected wrapRequest<R>(promise: Promise<R>) {
        return from(promise).pipe(
            // tự động retry 1 lần cho mấy lỗi mạng tạm thời
            retry(1),
            catchError((err) => {
                console.error(`❌ API Error at ${this.baseUrl}:`, err);
                return throwError(() => err);
            })
        );
    }

    list(params?: string) {
        return this.wrapRequest(
            axiosInstance.get<T[]>(`${this.baseUrl}?${params || ''}`)
        ).pipe(map(res => res.data));
    }

    getPage(params?: string) {
        return this.wrapRequest(
            axiosInstance.get<T[]>(`${this.baseUrl}/search?${params || ''}`)
        ).pipe(map(res => res.data));
    }

    create(data: T) {
        return this.wrapRequest(
            axiosInstance.post<T>(`${this.baseUrl}`, data)
        ).pipe(map(res => res.data));
    }

    update(id: number | string, data: T) {
        return this.wrapRequest(
            axiosInstance.put<T>(`${this.baseUrl}/${id}`, data)
        ).pipe(map(res => res.data));
    }

    getOne(id: number | string) {
        return this.wrapRequest(
            axiosInstance.get<T>(`${this.baseUrl}/${id}`)
        ).pipe(map(res => res.data));
    }

    delete(id: number | string) {
        return this.wrapRequest(
            axiosInstance.delete<T>(`${this.baseUrl}/${id}`)
        ).pipe(map(res => res.data));
    }

    getAll() {
        return this.wrapRequest(
            axiosInstance.get<T[]>(`${this.baseUrl}/get-all`)
        ).pipe(map(res => res.data));
    }
}
