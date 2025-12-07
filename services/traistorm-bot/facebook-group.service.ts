// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import axiosInstance from '../axiosInstance';
import {map, Observable} from "rxjs";
import {FacebookGroup, FacebookPage} from "@models/interface/traistorm-bot/facebook.page";

export class FacebookGroupService extends BaseService<FacebookGroup> {
    constructor() {
        super('/traistorm-bot/api/facebook-group');
    }

    findAllByPageId(body: any, page: number, size: number): Observable<FacebookPage[]> {
        const pageId = body?.pageId ?? -1;
        return this.wrapRequest(
            axiosInstance.post<FacebookGroup[]>(`${this.baseUrl}/find-all-by-page-id?pageId=${pageId}&page=${page}&size=${size}&sort=name,asc`, body)
        ).pipe(
            map(res => res.data)
        );
    }
}