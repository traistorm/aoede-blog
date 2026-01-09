import {FacebookPageService} from "@services/traistorm-bot/facebook-page.service";
import {FacebookGroupService} from "@services/traistorm-bot/facebook-group.service";
import {FacebookGroupPostService} from "@services/traistorm-bot/facebook-group-post.service";
import {FacebookCustomerService} from "@services/traistorm-bot/facebook-customer.service";
import {FacebookOrderService} from "@services/traistorm-bot/facebook-order.service";
import {FacebookOrderItemService} from "@services/traistorm-bot/facebook-order-item.service";
import { FacebookProductService } from '@services/traistorm-bot/facebook-product.service';

export const facebookPageService = new FacebookPageService();

export const facebookGroupService = new FacebookGroupService();

export const facebookGroupPostService = new FacebookGroupPostService();

export const facebookCustomerService = new FacebookCustomerService();

export const facebookOrderService = new FacebookOrderService;

export const facebookOrderItemService = new FacebookOrderItemService();

export const facebookProductService = new FacebookProductService();
