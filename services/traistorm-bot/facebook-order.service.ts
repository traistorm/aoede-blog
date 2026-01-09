// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import { FacebookOrder, FacebookOrderReq } from '@models/interface/traistorm-bot/facebook.page';
import { map, Observable } from 'rxjs';
import axiosInstance from '@services/axiosInstance';

export class FacebookOrderService extends BaseService<FacebookOrder> {
    constructor() {
        super('/traistorm-bot/api/facebook-order');
    }

    searchCustom(body: FacebookOrderReq, page: number, size: number): Observable<FacebookOrder[]> {
        return this.wrapRequest(
            axiosInstance.post<FacebookOrder[]>(`${this.baseUrl}/search-custom?page=${page}&size=${size}&sort=name,asc`, body),
        ).pipe(
            map(res => res.data),
        );
    }
}