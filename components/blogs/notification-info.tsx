import React, {useEffect, useState} from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import {useTranslation} from "next-i18next";
import {fetchNumberNotification} from "../../services/notification.api";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../../model/model";
import {setUser} from "../../redux/action"; // Nếu bạn chưa import icon của bootstrap

const NotificationInfo = ({ isMobile = false }) => {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.user);
    const [count, setCount] = useState(5);
    useEffect(() => {
        if (user) {
            fetchNumberNotification().then((res) => {
                dispatch(setUser({...user, notificationCount: res}));
            }).catch(console.error);
        }
        const interval = setInterval(() => {
            if (user) {
                fetchNumberNotification().then((res) => {
                    dispatch(setUser({...user, notificationCount: res}));
                }).catch(console.error);
            }``
        }, 60 * 2 * 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {isMobile ? (
                <>
                    {tTranslation('blog.navbar.notification')}
                </>
            ) : (
                <div style={{position: 'relative', display: 'inline-block'}}>
                    <i className="bi bi-bell" style={{fontSize: '1.25rem'}}></i>
                    {user?.notificationCount > 0 && (
                        <span
                            style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                backgroundColor: 'red',
                                color: 'white',
                                borderRadius: '50%',
                                width: '20px',
                                height: '20px',
                                fontSize: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            {user?.notificationCount}
                        </span>
                    )}
                </div>
            )}
        </>
    );
};

export default NotificationInfo;