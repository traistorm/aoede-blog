import {FacebookPageService} from "@services/bot/facebook-page.service";
import {FacebookGroupService} from "@services/bot/facebook-group.service";
import {FacebookGroupPostService} from "@services/bot/facebook-group-post.service";
import {FacebookCustomerService} from "@services/bot/facebook-customer.service";
import {FacebookOrderService} from "@services/bot/facebook-order.service";
import {FacebookOrderItemService} from "@services/bot/facebook-order-item.service";
import { FacebookProductService } from '@services/bot/facebook-product.service';

export const facebookPageService = new FacebookPageService();

export const facebookGroupService = new FacebookGroupService();

export const facebookGroupPostService = new FacebookGroupPostService();

export const facebookCustomerService = new FacebookCustomerService();

export const facebookOrderService = new FacebookOrderService;

export const facebookOrderItemService = new FacebookOrderItemService();

export const facebookProductService = new FacebookProductService();
