import {FacebookPageService} from "@services/traistorm-bot/facebook-page.service";
import {FacebookGroupService} from "@services/traistorm-bot/facebook-group.service";
import {FacebookGroupPostService} from "@services/traistorm-bot/facebook-group-post.service";

export const facebookPageService = new FacebookPageService();

export const facebookGroupService = new FacebookGroupService();

export const facebookGroupPostService = new FacebookGroupPostService();
