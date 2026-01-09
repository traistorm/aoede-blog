export interface SideBarItem {
    icon?: any;
    name?: string;
    active?: boolean;
    link?: string;
    children?: SideBarItem[];
}