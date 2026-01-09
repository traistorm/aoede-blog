import "../styles/global.css";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/router";
import { Provider } from "react-redux";
import store from "../redux/store";
import { ThemeProvider } from "next-themes";
import GradientCircularProgress from "../components/loading/gradient-circular-progress";
import { ApiProvider, useApiContext } from "../provider/apiContext";
import WatchRoute from "../components/watch-route/watch-route";
import { AppProps } from "next/app";
import { NextPageWithLayout } from "../layout/next-page-with-layout";
import { appWithTranslation } from "next-i18next";
import { Toaster } from "react-hot-toast";
import RouteLoading from "@components/loading/route-loading";

const App = ({ Component, pageProps }: AppProps) => {
    const router = useRouter();

    const getLayout = (Component as NextPageWithLayout).getLayout || ((page: ReactNode) => page);

    return (
        <ThemeProvider attribute="class" defaultTheme="light">
            <Provider store={store}>
                <ApiProvider>
                    <WatchRoute />
                    <MainLayout>{getLayout(<Component {...pageProps} />)}</MainLayout>
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            style: {
                                padding: "8px 12px",
                                fontSize: "14px",
                            },
                        }}
                    />
                </ApiProvider>
            </Provider>
        </ThemeProvider>
    );
};

// Layout chính
interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const { callApi } = useApiContext();

    return (
        <div className="relative">
            <RouteLoading />
            {callApi && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <GradientCircularProgress size={20} />
                </div>
            )}
            {children}
        </div>
    );
};

// Export App với `appWithTranslation`
export default appWithTranslation(App);