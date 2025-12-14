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