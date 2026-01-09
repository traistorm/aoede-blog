// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import {
    FacebookOrderItem,
    FacebookOrderReq
} from "@models/interface/traistorm-bot/facebook.page";
import {map, Observable} from "rxjs";
import axiosInstance from "@services/axiosInstance";

export class FacebookOrderItemService extends BaseService<FacebookOrderItem> {
    constructor() {
        super('/traistorm-bot/api/facebook-order-item');
    }

    searchCustom(body: FacebookOrderReq, page: number, size: number): Observable<FacebookOrderItem[]> {
        return this.wrapRequest(
            axiosInstance.post<FacebookOrderItem[]>(`${this.baseUrl}/search-custom?page=${page}&size=${size}&sort=name,asc`, body)
        ).pipe(
            map(res => res.data)
        );
    }
}