import {AbstractEntity} from "../index";

export interface FacebookPage extends AbstractEntity {
    pageId?: string;

    name?: string;

    accessToken?: string;

    autoPost?: number;
}

export interface FacebookGroup extends AbstractEntity {
    pageId?: string;

    name?: string;

    link?: string;

    postedToday: boolean;
}

export interface FacebookGroupPost extends AbstractEntity {
    groupId?: number;
}

export interface FacebookCustomer extends AbstractEntity {
    name?: string;
    lastTransaction?: number;
}

export interface FacebookOrder extends AbstractEntity {
    pageId?: number;
    customerId?: number;
    status?: number;
    note?: string;
}

export interface FacebookOrderItem extends AbstractEntity {
    orderId?: number;
    productId?: number;
    quantity?: number;
    price?: number;
    amount?: number;
}

export interface FacebookOrderReq {
    pageId?: number;
    customerId?: number;
}

export interface FacebookProduct extends AbstractEntity {
    name?: string;
    code?: string;
    imageUrl?: string;
    note?: string;
}

export interface FacebookProductRes {
    name?: string;
    code?: string;
    imageUrl?: string;
    note?: string;
}

export interface FacebookProductReq {
    id?: number;
}