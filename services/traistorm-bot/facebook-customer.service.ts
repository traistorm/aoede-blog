// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import {FacebookCustomer, FacebookGroup} from "@models/interface/traistorm-bot/facebook.page";
import {map, Observable} from "rxjs";
import axiosInstance from "@services/axiosInstance";

export class FacebookCustomerService extends BaseService<FacebookCustomer> {
    constructor() {
        super('/traistorm-bot/api/facebook-customer');
    }

    findAllByPageId(body: any, page: number, size: number): Observable<FacebookCustomer[]> {
        const pageId = body?.pageId ?? -1;
        return this.wrapRequest(
            axiosInstance.post<FacebookGroup[]>(`${this.baseUrl}/find-all-by-page-id?pageId=${pageId}&page=${page}&size=${size}&sort=name,asc`, body)
        ).pipe(
            map(res => res.data)
        );
    }
}