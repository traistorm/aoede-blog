import Head from 'next/head';
import classNames from "classnames/bind";
import styles from "./default.layout.module.scss";
import {useRouter} from "next/router";
import React, {useEffect, useState} from "react";
import Link from "next/link";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import {checkLogin} from "../../services/user.api";
import {setUser} from "../../redux/action";
import {useDispatch} from "react-redux";
import {Alert, Stack} from "@mui/material";
import {useTranslation} from "next-i18next";
import {Snowfall} from "react-snowfall";
import {useTheme} from "next-themes";
import CherryBlossom from "../../components/cherry/falling-cherry-blossom";
import ApricotBlossom from '../../components/cherry/falling-apricot-blossom';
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
    const [snow, setSnow] = useState(null);
    const [isSnowEnable, setIsSnowEnable] = useState(false);

    const { theme } = useTheme(); // Lấy theme hiện tại (light hoặc dark)
    const [backgroundImage, setBackgroundImage] = useState("");
    /*const [backgroundImage, setBackgroundImage] = useState("https://unblast.com/wp-content/uploads/2021/01/Space-Background-Image-2.jpg");*/
    const changeBackgroundImage = (imageUrl) => {
        setBackgroundImage(imageUrl); // Cập nhật URL của background
    };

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

    const handlePaste = (event) => {
        /*const items = event.clipboardData.items;
        console.log(items)
        for (const item of items) {
            if (item.type.startsWith('image/')) {
                const file = item.getAsFile();
                console.log(file);
            }
        }*/
    };

    return (
        <>
            <div
                onPaste={handlePaste}
                className="relative flex flex-col min-h-screen"
                style={{
                    backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                }}
            >
                {/* Chỉ thêm overlay nếu có background image */}
                {backgroundImage && (
                    <div
                        className={`absolute inset-0 transition-colors duration-300 ${
                            theme === "dark" ? "bg-black/50" : "bg-white/50"
                        }`}
                    ></div>
                )}

                {/* Nội dung chính */}
                <div className="relative z-10 flex flex-col min-h-screen">
                    <Navbar
                        isSnowEnable={isSnowEnable}
                        handleSnow={handleSnow}
                        setAlertDataFunction={setAlertDataFunction}
                        handleErrorFunction={handleErrorFunction}
                    />
                    {/*<CherryBlossom />
                    <ApricotBlossom />*/}
                    <div className="flex-1">
                        {React.cloneElement(children, {
                            setAlertDataFunction: setAlertDataFunction,
                            handleErrorFunction: handleErrorFunction,
                            changeBackgroundImage: changeBackgroundImage,
                        })}
                    </div>
                    <Footer/>
                </div>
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
