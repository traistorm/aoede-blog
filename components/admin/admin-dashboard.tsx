import Head from "next/head";
import Container from "../container";
import ContainerPage from "../container-page";
import React, {ReactNode, useEffect, useState} from "react";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import {NextPageWithLayout} from "../../layout/next-page-with-layout";
import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    ChartOptions,
    TooltipCallbacks,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    LineElement,   // Thêm LineElement
    PointElement   // Thêm PointElement
} from 'chart.js';
import { Line } from 'react-chartjs-2';

import {useSelector} from "react-redux";
import {useRouter} from "next/router";
import styles from "./admin.dashboard.module.scss";
const cx = classNames.bind(styles)
import {ArticleViewCountDTO, RootState} from "../../model/model";

import { Pie } from 'react-chartjs-2';
import { Bar } from 'react-chartjs-2';
import type { DatePickerProps } from 'antd';
import dynamic from "next/dynamic";
import {useTranslation} from "next-i18next";
const DatePicker = dynamic(() => import("antd/lib/date-picker"), { ssr: false });
import dayjs from 'dayjs';
import classNames from "classnames/bind";
import {
    getReportDataCount,
    getTopArticleViewCount,
    getVisitByCountry,
    getVisitCountDate
} from "../../services/dashboard.api";
import LoadingAnimation from "../loading/loading-animation";
ChartJS.register(
    Title,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,   // Đăng ký LineElement
    PointElement   // Đăng ký PointElement
);

interface AdminDashboardProps {}

const AdminDashboard: NextPageWithLayout<AdminDashboardProps> = ({}) => {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    const user = useSelector((state: RootState) => state.user);
    const router = useRouter();

    const [visitData, setVisitData] = useState([])
    const [visitCountDateData, setVisitCountDateData] = useState([]);
    const [totalVisit, setTotalVisit] = useState(0);
    const [dateFilter, setDateFilter] = useState(null);
    const [selectedDate, setSelectedDate] = useState(dayjs());
    const [articleViewData, setArticleViewData] = useState<ArticleViewCountDTO>();
    const [reportPostData, setReportPostData] = useState([]);
    const [reportCount, setReportCount] = useState(0);

    const onChange: DatePickerProps['onChange'] = (date, dateString) => {
        if (date) {
            const formattedDate = date.format("DD/MM/YYYY");
            setDateFilter(formattedDate);
            setSelectedDate(date);
        } else {
            const currentDate = new Date();
            const timeZone = 'Asia/Ho_Chi_Minh';
            const zonedDate = toZonedTime(currentDate, timeZone);
            const formattedDate = format(zonedDate, 'dd/MM/yyyy');
            setDateFilter(formattedDate);
        }
    };

    useEffect(() => {
        if (user) {
            const currentDate = new Date();
            const timeZone = 'Asia/Ho_Chi_Minh';
            const zonedDate = toZonedTime(currentDate, timeZone);
            const formattedDate = format(zonedDate, 'dd/MM/yyyy');
            // setSelectedDateString(formattedDate);
            setDateFilter(formattedDate);
            getVisitByCountry(formattedDate).then((res) => {
                setVisitData(res);
            }, (err) => {
            })

            getTopArticleViewCount().then((res) => {
                setArticleViewData(res);
            }, (err) => {
            })

            getVisitCountDate().then((res) => {
                setVisitCountDateData(res.visitCountDates);
                setTotalVisit(res.totalVisit);
            }, (err) => {
            })
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            getVisitByCountry(dateFilter).then((res) => {
                setVisitData(res);
            }, (err) => {
            })
        }
    }, [dateFilter]);

    useEffect(() => {
        getReportDataCount().then((res) => {
            // Post type = 0
            let reportCount = 0;
            let reportPostData = res.filter((item) => item.type === 0);
            setReportPostData(reportPostData);
            reportPostData.forEach(item => {
                reportCount += item.reportCount;
            })
            setReportCount(reportCount);
        }, (err) => {
        })
    }, []);

    const chartVisitData = {
        labels: visitData.map(item => item.country),  // Mảng chứa tên các quốc gia
        datasets: [
            {
                label: tTranslation("adminDashboard.description.visitDataByCountry"),
                data: visitData.map(item => item.visitCount),  // Mảng chứa số lượt truy cập
                backgroundColor: [
                    'rgba(255,99,132,0.2)',
                    'rgba(54,162,235,0.2)',
                    'rgba(255,206,86,0.2)',
                    'rgba(75,192,192,0.2)',
                    'rgba(153,102,255,0.2)'
                ],
                borderColor: [
                    'rgba(255,99,132,1)',
                    'rgba(54,162,235,1)',
                    'rgba(255,206,86,1)',
                    'rgba(75,192,192,1)',
                    'rgba(153,102,255,1)'
                ],
                borderWidth: 1
            }
        ]
    };

    const countVisit = (): number => {
        let visitCount = 0;
        visitData.forEach((visit) => {
            visitCount += visit.visitCount;
        })
        return visitCount;
    }

    const optionsChartVisit: ChartOptions<'pie'> = {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: tTranslation("adminDashboard.description.visitDataByCountry"),
                font: {
                    size: 16,  // Kích thước chữ tiêu đề biểu đồ
                    weight: 'bold',
                },
                padding: {
                    bottom: 20,  // Khoảng cách dưới tiêu đề
                },
            },
            legend: {
                position: 'right', // Di chuyển chú thích sang bên phải
            },
            tooltip: {
                callbacks: {
                    label: function (tooltipItem) {
                        return `${tooltipItem.label}: ${tooltipItem.raw} visits`;
                    } as TooltipCallbacks<'pie'>['label'], // Đảm bảo kiểu dữ liệu cho callback
                }
            }
        }
    };

    const chartArticleViewData = {
        labels: articleViewData?.articles?.map(item => item.shortTitle),  // Lấy tên bài viết từ title
        datasets: [
            {
                label: tTranslation("adminDashboard.description.articleViewCount"),
                data: articleViewData?.articles?.map(item => item.viewCount),  // Số lượt xem từ viewCount
                backgroundColor: 'rgba(75, 192, 192, 0.2)',  // Màu nền cho các cột
                borderColor: 'rgba(75, 192, 192, 1)',        // Màu viền cho các cột
                borderWidth: 1,                              // Độ dày của viền
            },
        ],
    };

    const optionsArticleView: ChartOptions<"bar"> = {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            legend: {
                position: 'top',  // Vị trí của legend
            },
            title: {
                display: true,  // Đảm bảo hiển thị tiêu đề biểu đồ
                text: tTranslation("adminDashboard.description.highestViewsForArticles"),  // Tiêu đề biểu đồ
                font: {
                    size: 16,  // Kích thước chữ tiêu đề biểu đồ
                    weight: 'bold',
                },
                padding: {
                    bottom: 20,  // Khoảng cách dưới tiêu đề
                },
            },
        },
        scales: {
            x: {
                type: 'category',  // Đảm bảo trục X là loại category
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục hoành
                    text: tTranslation("adminDashboard.description.articleTitle"),  // Tiêu đề trục hoành
                    font: {
                        size: 14,  // Kích thước chữ trục hoành
                        weight: 'bold',
                    },
                },
                ticks: {
                    autoSkip: false,  // Không bỏ qua ticks nếu không đủ không gian
                    maxRotation: 90,  // Góc quay của các label
                    minRotation: 90,
                },
            },
            y: {
                type: 'linear',  // Đảm bảo trục Y là loại linear
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục tung
                    text: tTranslation("adminDashboard.description.viewCount"),  // Tiêu đề trục tung
                    font: {
                        size: 14,  // Kích thước chữ trục tung
                        weight: 'bold',
                    },
                }
            },
        },
    };

    const chartVisitCountDate = {
        labels: visitCountDateData.map(item => item.date),  // Lấy ngày từ date (dd/MM/yyyy)
        datasets: [
            {
                label: tTranslation("adminDashboard.description.visitCountDate"),
                data: visitCountDateData.map(item => item.visitCount),  // Số lượt xem từ viewCount
                backgroundColor: 'rgba(75, 192, 192, 0.2)',  // Màu nền cho các điểm dữ liệu
                borderColor: 'rgb(0,111,255)',        // Màu đường viền của các điểm dữ liệu
                borderWidth: 2,                              // Độ dày của đường viền
                fill: true,                                   // Điền màu dưới đường (tùy chọn)
            },
        ],
    };

    const optionsVisitCountDate: ChartOptions<"line"> = {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            legend: {
                position: 'top',  // Vị trí của legend
            },
            title: {
                display: true,  // Đảm bảo hiển thị tiêu đề biểu đồ
                text: tTranslation("adminDashboard.description.visitCountDateChartTitle"),  // Tiêu đề biểu đồ
                font: {
                    size: 16,  // Kích thước chữ tiêu đề biểu đồ
                    weight: 'bold',
                },
                padding: {
                    bottom: 20,  // Khoảng cách dưới tiêu đề
                },
            },
        },
        scales: {
            x: {
                type: 'category',  // Trục X là loại category
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục hoành
                    text: tTranslation("adminDashboard.description.dateTitle"),  // Tiêu đề trục hoành (date)
                    font: {
                        size: 14,  // Kích thước chữ trục hoành
                        weight: 'bold',
                    },
                },
                ticks: {
                    autoSkip: true,  // Tự động bỏ qua ticks khi không đủ không gian
                    maxRotation: 45,  // Góc quay của các label (để dễ đọc)
                    minRotation: 45,
                },
            },
            y: {
                type: 'linear',  // Trục Y là loại linear
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục tung
                    text: tTranslation("adminDashboard.description.visitCountTitle"),  // Tiêu đề trục tung
                    font: {
                        size: 14,  // Kích thước chữ trục tung
                        weight: 'bold',
                    },
                },
            },
        },
    };

    const chartReportPostData = {
        labels: reportPostData.map(item => item.relatedName),  // Lấy tên bài viết từ title
        datasets: [
            {
                label: tTranslation("adminDashboard.report.reportCount"),
                data: reportPostData.map(item => item.reportCount),  // Số lượt xem từ viewCount
                backgroundColor: 'rgba(250,40,65,0.2)',  // Màu nền cho các cột
                borderColor: 'rgb(246,63,63)',        // Màu viền cho các cột
                borderWidth: 1,                              // Độ dày của viền
            },
        ],
    };

    const optionsReportPost: ChartOptions<"bar"> = {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
            legend: {
                position: 'top',  // Vị trí của legend
            },
            title: {
                display: true,  // Đảm bảo hiển thị tiêu đề biểu đồ
                text: tTranslation("adminDashboard.report.reportPostChartTitle"),  // Tiêu đề biểu đồ
                font: {
                    size: 16,  // Kích thước chữ tiêu đề biểu đồ
                    weight: 'bold',
                },
                padding: {
                    bottom: 20,  // Khoảng cách dưới tiêu đề
                },
            },
        },
        scales: {
            x: {
                type: 'category',  // Đảm bảo trục X là loại category
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục hoành
                    text: tTranslation("adminDashboard.report.postTitle"),  // Tiêu đề trục hoành
                    font: {
                        size: 14,  // Kích thước chữ trục hoành
                        weight: 'bold',
                    },
                },
                ticks: {
                    autoSkip: false,  // Không bỏ qua ticks nếu không đủ không gian
                    maxRotation: 90,  // Góc quay của các label
                    minRotation: 90,
                },
            },
            y: {
                type: 'linear',  // Đảm bảo trục Y là loại linear
                title: {
                    display: true,  // Hiển thị tiêu đề cho trục tung
                    text: tTranslation("adminDashboard.report.reportCount"),  // Tiêu đề trục tung
                    font: {
                        size: 14,  // Kích thước chữ trục tung
                        weight: 'bold',
                    },
                }
            },
        },
    };


    const [isHydrated, setIsHydrated] = useState(false);
    useEffect(() => {
        setIsHydrated(true); // Đặt `isHydrated` thành true sau khi component render trên client
    }, []);

    if (!isHydrated) {
        return null; // Hoặc có thể trả về một loading spinner
    }

    if (user === null) {
        // Chuyển hướng người dùng tới trang 403
        router.push('/403');
        return null;
    }
    if (user && !user?.isAdmin) {
        // Chuyển hướng người dùng tới trang 403
        router.push('/403');
        return null;
    }

    return (
        <>
            {/*<Head>
                <title>Admin dashboard - Age of Empires Blog</title>
                <meta name="description" content="Admin dashboard - Age of Empires Blog"/>
                <meta property="og:title" content="Admin dashboard - Age of Empires Blog"/>
                <meta property="og:description" content="Admin dashboard - Age of Empires Blog"/>
                <meta property="og:image" content="/images/bg-home.jpg"/>
                <meta property="og:url" content={`${domain}/contact`}/>
                <meta property="og:type" content="website"/>
                <meta name="twitter:card" content="summary_large_image"/>
                <meta name="twitter:title" content="Admin dashboard - Age of Empires Blog"/>
                <meta name="twitter:description" content="Admin dashboard - Age of Empires Blog"/>
                <meta name="twitter:image" content="/images/bg-home.jpg"/>
                <link rel="canonical" href={`${domain}/contact`}/>
                <link rel="icon" href="/favicon-16x16.ico" sizes="16x16"/>
                <link rel="icon" href="/favicon-32x32.ico" sizes="32x32"/>
                <link rel="icon" href="/favicon-48x48.ico" sizes="48x48"/>
                <link rel="icon" href="/favicon-96x96.ico" sizes="96x96"/>
                <link rel="icon" href="/favicon-144x144.ico" sizes="144x144"/>
                <link rel="icon" href="/favicon-192x192.ico" sizes="192x192"/>
                <link rel="icon" href="/favicon-256x256.ico" sizes="256x256"/>
                <link rel="icon" href="/favicon.ico"/>
                <link rel="manifest" href="/manifest.json"/>
            </Head>*/}
            {/* TODO: Khoảng ngày (date range) */}
            {/* TODO: Khoảng ngày (date range) */}
            {/* TODO: Khoảng ngày (date range) */}
            {/* TODO: Khoảng ngày (date range) */}
            <Container>
                <ContainerPage>
                    {/*<LoadingAnimation />*/}
                    <div className="mb-5">
                        <div
                            className="text-2xl font-bold mb-5">{tTranslation("adminDashboard.description.blogTraffic")}</div>
                        <div>
                            <DatePicker
                                value={selectedDate}
                                onChange={onChange}
                                format="DD/MM/YYYY"
                                size="large"/>
                        </div>
                        <div className="mt-5">
                            {visitData.length === 0 ? (
                                <div>
                                    <div
                                        className="text-lg font-bold italic">{tTranslation("adminDashboard.noTrafficToday")}</div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className={cx("chart-visit-container")}>
                                        <Pie data={chartVisitData} options={optionsChartVisit}/>
                                    </div>
                                    <div className="flex justify-center items-center">
                                        <div className="text-lg font-bold">
                                            {tTranslation("adminDashboard.blogTraffic")}: {countVisit()}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold mb-5">
                            {tTranslation("adminDashboard.description.visitCountDateChartInformation")}
                        </div>
                        <div className="text-xl font-bold mb-5">
                            {tTranslation("adminDashboard.description.totalVisit")}: {totalVisit}
                        </div>
                        <div className={cx("chart-visit-count-date-container")}>
                            <Line data={chartVisitCountDate} options={optionsVisitCountDate}/>
                        </div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold mb-5">
                            {tTranslation("adminDashboard.description.articleInformation")}
                        </div>
                        <div className="text-xl font-bold mb-5">
                            {tTranslation("adminDashboard.description.totalPost")} : {articleViewData?.totalPost}
                        </div>
                        <div className={cx("chart-article-view-container")}>
                            <Bar data={chartArticleViewData} options={optionsArticleView}/>
                        </div>
                    </div>

                    <div>
                        <div className="text-2xl font-bold mb-5">
                            {tTranslation("adminDashboard.report.reportPostTitle")}
                        </div>
                        <div className="text-xl font-bold mb-5">
                            {tTranslation("adminDashboard.report.totalReport")} : {reportCount}
                        </div>
                        <div className={cx("chart-article-view-container")}>
                            <Bar data={chartReportPostData} options={optionsReportPost}/>
                        </div>
                    </div>
                </ContainerPage>
            </Container>
        </>
    )
}

export default AdminDashboard

/*
AdminDashboard.getLayout = (page: ReactNode) => {
    return (
        <DefaultLayout>{page}</DefaultLayout>
    )
}*/
