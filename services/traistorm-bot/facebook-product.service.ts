// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import {
    FacebookProduct, FacebookProductReq,
} from '@models/interface/traistorm-bot/facebook.page';
import {map, Observable} from "rxjs";
import axiosInstance from "@services/axiosInstance";

export class FacebookProductService extends BaseService<FacebookProduct> {
    constructor() {
        super('/traistorm-bot/api/facebook-product');
    }

    searchCustom(body: FacebookProductReq, page: number, size: number): Observable<FacebookProduct[]> {
        return this.wrapRequest(
            axiosInstance.post<FacebookProduct[]>(`${this.baseUrl}/search-custom?page=${page}&size=${size}&sort=name,asc`, body)
        ).pipe(
            map(res => res.data)
        );
    }
}