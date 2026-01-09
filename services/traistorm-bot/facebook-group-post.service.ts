// src/services/FacebookPageService.ts
import { BaseService } from '@services/base.service';
import { FacebookGroupPost } from "@models/interface/traistorm-bot/facebook.page";

export class FacebookGroupPostService extends BaseService<FacebookGroupPost> {
    constructor() {
        super('/traistorm-bot/api/facebook-group-post');
    }
}