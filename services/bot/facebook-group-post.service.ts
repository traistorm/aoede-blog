// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import { FacebookGroupPost } from "@models/interface/bot/facebook.page";

export class FacebookGroupPostService extends BaseService<FacebookGroupPost> {
    constructor() {
        super('/bot/api/facebook-group-post');
    }
}