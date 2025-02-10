export interface Option {
    value: any;

    label: any;
}

export interface TableProps {
    sttColumn?: boolean;

    data: Array<Record<string, any>>; // Dữ liệu dưới dạng mảng các object

    columns: Array<{ key?: string; label?: string, body?: any, style?: any }>; // Định nghĩa cột

    withPagination?: boolean; // Bật/tắt pagination

    itemsPerPage?: number; // Số mục hiển thị mỗi trang (mặc định 10)

    page?: number; // Trang hiện tại (điều khiển từ bên ngoài)

    onPageChange?: (page: number) => void; // Callback khi chuyển trang

    totalPages?: number;
}

export interface Tab {
    label?: string;
    component?: React.ReactElement;
}

export interface TabsProps {
    tabs: Tab[];
}