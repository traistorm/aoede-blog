import React, {useEffect, useState} from "react"
import styles from "./customer.module.scss"
import classNames from "classnames/bind";
import Head from "next/head";
import {serverSideTranslations} from "next-i18next/serverSideTranslations";
import {useTranslation} from "next-i18next";
import TraistormBotLayout from "../../../layout/traistorm-bot-layout/traistorm-bot-layout";
import {
    facebookCustomerService, facebookOrderService,
    facebookPageService
} from "@services/traistorm-bot";
import DropdownSingle from "../../../components/ui/dropdown-single";
import Table from "@components//table/table";
import {FacebookCustomer, FacebookGroup, FacebookPage} from "@models/interface/traistorm-bot/facebook.page";
import { isArray } from "lodash";
import {FiCheckSquare, FiCopy, FiExternalLink, FiShoppingBag, FiSquare} from "react-icons/fi";
import toast from "react-hot-toast";
import {FetchDataFn} from "../../../model/component";
import 'react-confirm-alert/src/react-confirm-alert.css';
import Swal from "sweetalert2";
import {convertLongToDateAsString} from "../../../utils/dateUtils";

const cx = classNames.bind(styles)

export const getServerSideProps = async ({locale}) => ({
    props: {
        ...(await serverSideTranslations(locale, ["common", "error", "success"])),
    },
});

export default function Customer() {
    const [reloadKey, setReloadKey] = useState(0);
    const handleViewOrder = (customer: FacebookCustomer) => {

    }

    const {t: tTranslation} = useTranslation();
    const columns = [
        {key: "name", label: "Name"},
        {
            key: "lastTransaction",
            label: "Last transaction",
            body: (row: FacebookCustomer) => (
                <div className="flex items-center gap-3">
                    {/* Checkbox confirm */}
                    {
                        row.lastTransaction != null? (
                            <>
                                {convertLongToDateAsString(row.lastTransaction)}
                            </>
                        ) : (
                            <>
                                No transactions
                            </>
                        )
                    }
                </div>
            )
        },
        {
            key: "actions",
            label: "Actions",
            body: (row: FacebookCustomer) => (
                <div className="flex items-center gap-3">
                    {/* Checkbox confirm */}
                    <button
                        onClick={() => handleViewOrder(row)}
                        className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        title="View order"
                    >
                        <FiShoppingBag size={20} className="text-green-600" />
                    </button>
                </div>
            )
        }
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
        return facebookCustomerService.findAllByPageId(body, page, size);
    };

    // Detail article
    return (
        <>
            <Head>
                <title>Profile</title>
                <link rel="icon" href="/static/traistorm.ico"/>
            </Head>
            <div>
                <div className="grid grid-cols-4 gap-4">
                    <div className={cx("")}>
                        <DropdownSingle
                            valueField={"id"}
                            displayField={"name"}
                            options={pageOptions}
                            placeholder={"Select a page"}
                            selectedOption={pageIdSelected}
                            setSelectedOption={setPageIdSelected}
                            errors={{}}/>
                    </div>
                    {/*<div className={cx("")}>
                        <DropdownSingle
                            valueField={"id"}
                            displayField={"name"}
                            options={customerOptions}
                            placeholder={"Select a customers"}
                            selectedOption={customerIdSelected}
                            setSelectedOption={setCustomerIdSelected}
                            errors={{}}/>
                    </div>*/}
                </div>
                {/*<div>
                    <h1 className="text-xl font-bold mb-4">{tTranslation("userManager.usersList")}</h1>
                    <Table
                        data={data}
                        columns={columns}
                        withPagination={true}
                        itemsPerPage={10}
                        page={currentPage}
                        onPageChange={(page) => setCurrentPage(page)}
                        sttColumn={true}
                        totalPages={totalPages}
                    />
                </div>*/}

                <div className={cx("mt-5")}>
                    <Table
                        reloadKey={reloadKey}
                        columns={columns}
                        sttColumn={true}
                        fetchData={fetchData}
                        defaultBody={{
                            pageId: pageIdSelected
                        }}
                    />
                </div>
            </div>
        </>
    )

}

Customer.getLayout = function getLayout(page) {
    return (
        <TraistormBotLayout>{page}</TraistormBotLayout>
    )
}