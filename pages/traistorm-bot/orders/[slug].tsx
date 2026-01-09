import React, {useEffect, useState} from "react"
import styles from "./order-detail.module.scss"
import classNames from "classnames/bind";
import Head from "next/head";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
import {useTranslation} from "next-i18next";
import {
    facebookCustomerService,
    facebookOrderItemService,
    facebookOrderService,
    facebookPageService
} from "@services/traistorm-bot";
import Table from "@components/table/table";
import {FacebookCustomer, FacebookOrder, FacebookOrderItem} from "@models/interface/traistorm-bot/facebook.page";
import {isArray} from "lodash";
import {FiCalendar, FiEye, FiFileText, FiTruck} from "react-icons/fi";
import 'react-confirm-alert/src/react-confirm-alert.css';
import TraistormBotLayout from "@layout/traistorm-bot-layout/traistorm-bot-layout";
import {FetchDataFn} from "@model/component";
import {useRouter} from "next/router";
import {formatNumber} from "@utils/number-utils";
import {ORDER_STATUS_MAP} from "../../../constants/bot";

const cx = classNames.bind(styles)

export const getServerSideProps = async ({locale}) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function OrderDetail() {
    const [orderId, setOrderId] = useState(null);
    const [order, setOrder] = useState<FacebookOrder>(null);
    const router = useRouter();

    useEffect(() => {
        const orderIdNumber = Number(router.query.slug);
        if (router.query.slug && orderIdNumber) {
            setOrderId(orderIdNumber);
            facebookOrderService.getOne(orderIdNumber).subscribe({
                next: (res) => {
                    setOrder(res);
                    /*setCustomerOptions(res);
                    if (isArray(res) && res.length > 0) {
                        setCustomerIdSelected(res[0].id);
                    }*/
                },
                error: (err) => {
                    console.log(err);
                }
            });
        }
    }, [router.query.slug]);

    const [reloadKey, setReloadKey] = useState(0);
    const handleViewOrderItem = (customer: FacebookCustomer) => {

    }

    const {t: tTranslation} = useTranslation();
    const columns = [
        {key: "productName", label: "Product name"},
        {
            key: "quantity",
            label: "Quantity",
            body: (row: FacebookOrderItem) => (
                <>
                    {formatNumber(row.quantity)}
                </>
            )
        },
        {
            key: "price",
            label: "Price",
            body: (row: FacebookOrderItem) => (
                <>
                    {formatNumber(row.price)}
                </>
            )
        },
        {
            key: "amount",
            label: "Amount",
            body: (row: FacebookOrderItem) => (
                <>
                {formatNumber(row.amount)}
                </>
            )
        },
        /*{
            key: "actions",
            label: "Actions",
            body: (row: FacebookOrderItem) => (
                <div className="flex items-center gap-3">
                    {/!* Checkbox confirm *!/}
                    <button
                        onClick={() => handleViewOrderItem(row)}
                        className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        title="View orders"
                    >
                        <FiEye size={20} className="text-green-600"/>
                    </button>
                </div>
            )
        }*/
    ];

    const [pageOptions, setPageOptions] = useState([]);
    const [pageIdSelected, setPageIdSelected] = useState<number>(null);

    const [customerOptions, setCustomerOptions] = useState([]);
    const [customerIdSelected, setCustomerIdSelected] = useState<number>(null);

    /*useEffect(() => {
        if (pageIdSelected != null) {
            facebookGroupService.findAllByPageId(pageIdSelected, currentPage, sizePerPage).subscribe({
                next: (res) => {
                    setFacebookGroups(res);
                },
                error: (err) => {
                    console.log(err);
                }
            })
        }
    }, [pageIdSelected]);*/

    useEffect(() => {
        facebookPageService.getAll().subscribe({
            next: (res) => {
                setPageOptions(res);
                if (isArray(res) && res.length > 0) {
                    setPageIdSelected(res[0].id);
                }
            },
            error: (err) => {
                console.log(err);
            }
        });

        facebookCustomerService.getAll().subscribe({
            next: (res) => {
                setCustomerOptions(res);
                if (isArray(res) && res.length > 0) {
                    setCustomerIdSelected(res[0].id);
                }
            },
            error: (err) => {
                console.log(err);
            }
        });
    }, []);

    const fetchData: FetchDataFn = (body, page, size) => {
        return facebookOrderItemService.searchCustom(body, page, size);
    };

    // Detail article
    return (
        <>
            <Head>
                <title>Profile</title>
                <link rel="icon" href="/static/traistorm.ico"/>
            </Head>
            <div>
                {/* ===== ORDER META ===== */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Created date */}
                    <div className="rounded-lg border bg-white p-4">
                        <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                            <FiCalendar/>
                            <span>Created</span>
                        </div>
                        <div className="font-medium text-gray-800">

                            {new Date(order?.created).toLocaleString("en-GB")}
                        </div>
                    </div>

                    {/* Status */}
                    <div className="rounded-lg border bg-white p-4">
                        <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                            <FiTruck/>
                            <span>Status</span>
                        </div>

                        <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium 
                            ${ORDER_STATUS_MAP[order?.status]?.color}`}
                        >
                            {ORDER_STATUS_MAP[order?.status]?.label}
                        </span>
                    </div>

                    {/* Order note */}
                    <div className="rounded-lg border bg-white p-4">
                        <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                            <FiFileText/>
                            <span>Order note</span>
                        </div>

                        {order?.note ? (
                            <p className="text-sm text-gray-700 whitespace-pre-line line-clamp-4">
                                {order.note}
                            </p>
                        ) : (
                            <p className="text-sm italic text-gray-400">
                                No note
                            </p>
                        )}
                    </div>
                </div>
                <div className={cx("mt-5")}>
                    <Table
                        reloadKey={reloadKey}
                        columns={columns}
                        sttColumn={true}
                        fetchData={fetchData}
                        defaultBody={{
                            orderId: orderId
                        }}
                    />
                </div>
            </div>
        </>
    )

}

OrderDetail.getLayout = function getLayout(page) {
    return (
        <TraistormBotLayout>{page}</TraistormBotLayout>
    )
}