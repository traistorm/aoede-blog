import {Observable} from "rxjs";

export type FetchDataFn = (
    body: any,
    page: number,
    size: number,
    sort?: string
) => Observable<any>;


export interface Option {
    value: any;

    label: any;
}

export interface TableColumn {
    key?: string;                      // Field trong data
    label?: string;                    // Header hiển thị
    body?: (row: any) => JSX.Element;  // Custom render cho cell
    style?: React.CSSProperties;       // Style của cell
}

export interface TableProps {
    reloadKey?: number;

    sttColumn?: boolean;

    /*data: Array<Record<string, any>>;*/

    columns: TableColumn[];

    fetchData: FetchDataFn;

    defaultBody?: Record<string, any>;
}

export interface Tab {
    label?: string;
    component?: React.ReactElement;
}

export interface TabsProps {
    tabs: Tab[];
}