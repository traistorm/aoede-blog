// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import axiosInstance from '../axiosInstance';
import {map} from "rxjs";
import {FacebookPage} from "@models/interface/traistorm-bot/facebook.page";

export class FacebookPageService extends BaseService<FacebookPage> {
    constructor() {
        super('/traistorm-bot/api/facebook-page');
    }

    /*getPostsCustom() {
        return this.wrapRequest(
            axiosInstance.get(`${this.baseUrl}/custom`)
        ).pipe(
            map(res => res.data)
        );
    }*/


}