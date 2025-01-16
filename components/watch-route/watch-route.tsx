import { useEffect } from 'react';
import { useRouter } from 'next/router';

const WatchRoute = () => {
    const router = useRouter();

    useEffect(() => {
        const handleRouteChange = (url: string) => {
            // Kiểm tra nếu người dùng chuyển đến trang /login
            if (url === '/login' && router.pathname !== '/login') {
                // Lưu lại trang trước khi chuyển đến login
                // console.log(router.asPath);
                localStorage.setItem('lastVisitedPage', router.asPath);
            }
        };

        router.events.on('routeChangeStart', handleRouteChange);

        return () => {
            router.events.off('routeChangeStart', handleRouteChange);
        };
    }, [router]); // Hook này sẽ được gọi mỗi khi router thay đổi

    return null; // Component này không cần render gì cả
};

export default WatchRoute;
