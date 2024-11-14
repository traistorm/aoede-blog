import { createContext, useState, useContext, ReactNode } from 'react';

// Định nghĩa kiểu cho context
interface ApiContextType {
    callApi: boolean;
    toggleApiCall: (status: boolean) => void;
}

// Tạo context và chỉ định kiểu dữ liệu cho nó
const ApiContext = createContext<ApiContextType | undefined>(undefined);

// Hook để sử dụng context
export const useApiContext = (): ApiContextType => {
    const context = useContext(ApiContext);
    if (!context) {
        throw new Error('useApiContext must be used within an ApiProvider');
    }
    return context;
};

// Định nghĩa props cho ApiProvider
interface ApiProviderProps {
    children: ReactNode;
}

// Component ApiProvider để cung cấp context cho toàn bộ ứng dụng
export const ApiProvider: React.FC<ApiProviderProps> = ({ children }) => {
    const [callApi, setCallApi] = useState<boolean>(false);  // Trạng thái API call

    // Hàm để thay đổi trạng thái callApi
    const toggleApiCall = (status: boolean): void => {
        setCallApi(status);
    };

    return (
        <ApiContext.Provider value={{ callApi, toggleApiCall }}>
            {children}
        </ApiContext.Provider>
    );
};
