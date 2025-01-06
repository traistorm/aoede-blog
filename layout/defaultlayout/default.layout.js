import Head from 'next/head';
import classNames from "classnames/bind";
import styles from "./default.layout.module.scss";
import {useRouter} from "next/router";
import React, {useEffect, useState} from "react";
import Link from "next/link";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import {checkLogin} from "../../api/user.api";
import {setUser} from "../../redux/action";
import {useDispatch} from "react-redux";
import {Alert, Stack} from "@mui/material";
import {useTranslation} from "react-i18next";
import {Snowfall} from "react-snowfall";
const cx = classNames.bind(styles)

export default function DefaultLayout({children}) {
    //const { user, loading } = useUser();
    const [alertData, setAlertData] = useState([]);
    const [selectedPage, setSelectedPage] = useState("home")
    const dispatch = useDispatch();
    const router = useRouter();
    const { pathname } = router;
    const { t: tTranslation, i18n } = useTranslation();
    const { t: tError } = useTranslation('error');
    const snowObject = <Snowfall style={{ zIndex: 5, position: "fixed" }} />
    const [snow, setSnow] = useState(snowObject);
    const [isSnowEnable, setIsSnowEnable] = useState(false);
    useEffect(() => {
        if (pathname.includes('/home') || pathname === "/") {
            setSelectedPage("home");
        } else if (pathname.includes('/article')) {
            setSelectedPage("post");
        } else if (pathname.includes('/community')) {
            setSelectedPage("community");
        }

        if (localStorage.getItem("token")) {
            checkLogin(localStorage.getItem("token")).then((res) => {
                dispatch(setUser(res.data));
                if (pathname.includes('/login')) {
                    router.push("/");
                }
            }, (err) => {
                localStorage.removeItem("token");
                dispatch(setUser(null));
                //router.push("/login");
            })
        } else {
            dispatch(setUser(null));
            //router.push("/login");
        }
    }, []);

    const setAlertDataFunction = (type, content) => {
        setAlertData(prevAlertData => [
            ...prevAlertData,
            { type, content }
        ]);
    };

    const handleErrorFunction = (err) => {
        const errorMessage = tError(`${err.entityName}.${err.errorKey}`);
        if (errorMessage) {
            setAlertDataFunction("error", errorMessage);
        } else {
            setAlertDataFunction("error", err.errorKey);
        }
    }

    const handleChangeSelectedPage = (page) => {
        setSelectedPage(page);
    }

    const handleEnableSnow = () => {
        setSnow(snowObject);
    }

    const handleDisableSnow = () => {
        setSnow(null);
    }

    const handleSnow = (state) => {
        if (state) {
            setSnow(snowObject);
            setIsSnowEnable(true);
        } else {
            setSnow(null);
            setIsSnowEnable(false);
        }
    }

    return (
        <>
            <div className="flex flex-col min-h-screen">
                <Navbar isSnowEnable={isSnowEnable} handleSnow={handleSnow} setAlertDataFunction={setAlertDataFunction} handleErrorFunction={handleErrorFunction} />
                {/* Nội dung trang chính */}
                <div className="flex-1">
                    {React.cloneElement(children, {
                        setAlertDataFunction: setAlertDataFunction,
                        handleErrorFunction: handleErrorFunction,
                    })}
                </div>

                <Footer/>
            </div>
            <Stack className="fixed" sx={{top: "10px", right: "10px", zIndex: 1000000, width: "400px"}} spacing={2}>
                {alertData.map((alert, index) => {
                    return (
                        <>
                            {
                                (alert.type === "updateSuccess" || alert.type === "createSuccess" || alert.type === "success") ? (
                                    <Alert
                                        key={index}
                                        className={cx('transition-opacity duration-500 ease-in-out opacity-100', 'alert')}
                                        severity="success">
                                        {alert.content}
                                    </Alert>
                                ) : (
                                    <Alert
                                        key={index}
                                        className={cx('transition-opacity duration-500 ease-in-out opacity-100', 'alert')}
                                        severity="error">
                                        {alert.content}
                                    </Alert>
                                )
                            }
                        </>
                    )
                })}
            </Stack>
            {snow}
        </>
    );
}
