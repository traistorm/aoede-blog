import '../styles/global.css';
import {ReactNode, useEffect} from "react";
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import store from "../redux/store";
import { ThemeProvider } from "next-themes";
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import GradientCircularProgress from "../components/loading/gradient-circular-progress";
import { ApiProvider, useApiContext } from "../provider/apiContext";
import WatchRoute from "../components/watch-route/watch-route"; // Import file cấu hình i18n
import { AppProps } from "next/app";
import { NextPage } from "next";
import {NextPageWithLayout} from "../layout/next-page-with-layout";
// Định nghĩa App component với props

export default function App({ Component, pageProps }: AppProps) {
    const router = useRouter();

    useEffect(() => {
        /*const intervalId = setInterval(() => {
            // Gọi hàm của bạn ở đây
            updateActiveUser();
        }, 30000); // Thời gian đặt là 30 giây*/

        // Check token and check login
        // If token is ok => go to home page
        /*if (localStorage.getItem("token")) {
            checkLogin(localStorage.getItem("token")).then((res) => {
                router.push("/");
            }, (err) => {
                localStorage.removeItem("token");
            })
        }*/

    }, []);

    const updateActiveUser = () => {
        /*if (Cookies.get("token") !== undefined) {
            updateActive().then((res) => {

            }, (err) => {

            })
        } else {
            router.push('/');
        }*/
    };

    // Use the layout defined at the page level, if available
    const getLayout = (Component as NextPageWithLayout).getLayout || ((page: ReactNode) => page);

    return (
        <I18nextProvider i18n={i18n}>
            <ThemeProvider attribute="class" defaultTheme="light">
                <Provider store={store}>
                    <ApiProvider>
                        <WatchRoute></WatchRoute>
                        <MainLayout>
                            {getLayout(<Component {...pageProps} />)}
                        </MainLayout>
                    </ApiProvider>
                </Provider>
            </ThemeProvider>
        </I18nextProvider>
    );
}

// Định nghĩa kiểu cho MainLayout và children props
interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const { callApi } = useApiContext();  // Lấy trạng thái callApi từ context

    return (
        <div className="relative">
            {callApi ? (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <GradientCircularProgress size={20} />
                </div>
            ) : null}

            {/* Nội dung chính của ứng dụng */}
            {children}
        </div>
    );
};
