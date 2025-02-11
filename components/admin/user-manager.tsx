import React, {useEffect, useState} from "react";
import UploadImage from "../ui/upload-image";
import Table from "../table/table";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import Container from "../container";
import Head from "next/head";
import classNames from "classnames/bind";
import styles from "./user.manager.module.scss";
import {useTranslation} from "react-i18next";
import {deleteImage, getImageUploaded} from "../../api/file.api";
import Swal from 'sweetalert2';
import {Tooltip} from "react-tooltip";
import {useSelector} from "react-redux";
import {RootState} from "../../model/model";
import router, {useRouter} from "next/router";
import {activeUser, deleteUser, getUsers, inactiveUser, resetPassword} from "../../api/user.api";
import Link from "next/link";

const cx = classNames.bind(styles);

export default function UserManager({ setAlertDataFunction, handleErrorFunction }) {
    const domain = process.env.NEXT_PUBLIC_DOMAIN;
    const { t: tTranslation } = useTranslation();
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false); // Trạng thái modal
    const [isCopied, setIsCopied] = useState(false); // Trạng thái thông báo copy link
    const user = useSelector((state: RootState) => state.user);
    const router = useRouter();

    const handleCopyUrl = () => {
        if (imageUrl) {
            navigator.clipboard.writeText(imageUrl);
            setIsCopied(true); // Hiển thị thông báo
            setTimeout(() => setIsCopied(false), 10000); // Tự động ẩn sau 10 giây
        }
    };

    const [previewImageModal, setPreviewImageModal] = useState(false);
    const [previewImageUrl, setPreviewImageUrl] = useState("");

    const handleViewUserProfile = (data) => {
        router.push(`/user/?${data.username}`);
    };

    const [currentPage, setCurrentPage] = useState<number>(0);
    const [sizePerPage, setSizePerPage] = useState<number>(10);
    const [totalPages, setTotalPages] = useState(0);

    const columns = [
        { key: "username", label: tTranslation("userManager.username") },
        { key: "fullName", label: tTranslation("userManager.fullName") },
        { key: "role", label: tTranslation("userManager.role"), body: (row) => (row.isAdmin? tTranslation("userManager.roleAdmin") : tTranslation("userManager.roleUser")) },
        { key: "active", label: tTranslation("userManager.status"), body: (row) => (row.active === 1 ? tTranslation("userManager.userActive") : tTranslation("userManager.userInactive")) },
        {
            key: "action",
            label: tTranslation("userManager.action"),
            body: (row, index) => (
                <div className="">
                    {!row.isAdmin && (
                        <>
                            {/* Delete Button */}
                            <button
                                data-tooltip-id={`tooltip-delete-${index}`}
                                data-tooltip-content={tTranslation("userManager.deleteUser")}
                                className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                                onClick={() => handleDelete(row)}
                            >
                                <i className="bi bi-trash text-red-500 hover:text-blue-500"></i>
                            </button>
                            <Tooltip className="z-50" id={`tooltip-delete-${index}`}/>
                        </>
                    )}

                    {/* Reset password button */}
                    <button
                        data-tooltip-id={`tooltip-reset-${index}`}
                        data-tooltip-content={tTranslation("userManager.resetPassword")}
                        className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                        onClick={() => resetPasswordUser(row)}
                    >
                        <i className="bi bi-arrow-counterclockwise text-blue-700 hover:text-blue-500"></i>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-reset-${index}`}/>

                    {row.active === 0 && !row.isAdmin && (
                        <>
                            {/* Active button */}
                            <button
                                data-tooltip-id={`tooltip-reset-${index}`}
                                data-tooltip-content={tTranslation("userManager.activeUser")}
                                className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                                onClick={() => handleActiveUser(row)}
                            >
                                <i className="bi bi-eye text-green-500 hover:text-blue-500"></i>
                            </button>
                            <Tooltip className="z-50" id={`tooltip-active-${index}`}/>
                        </>
                    )}

                    {row.active === 1 && !row.isAdmin && (
                        <>
                            {/* Inactive button */}
                            <button
                                data-tooltip-id={`tooltip-reset-${index}`}
                                data-tooltip-content={tTranslation("userManager.inactiveUser")}
                                className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                                onClick={() => handleInactiveUser(row)}
                            >
                                <i className="bi bi-eye-slash text-gray-500 hover:text-blue-500"></i>
                            </button>
                            <Tooltip className="z-50" id={`tooltip-inactive-${index}`}/>
                        </>
                    )}

                    {/* View Button */}
                    <button
                        data-tooltip-id={`tooltip-view-${index}`}
                        data-tooltip-content={tTranslation("userManager.viewUser")}
                        className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                    >
                        <Link href={`/author/${row.username}`} target="_blank"
                              className="bi bi-person-circle text-blue-700 hover:text-blue-500"></Link>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-view-${index}`}/>
                </div>
            ),
        }
    ];

    const handleDelete = (row) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You are about to delete user ${row.username}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete user!',
        }).then((result) => {
            if (result.isConfirmed) {
                deleteUser(row.id).then((res) => {
                    setAlertDataFunction("success", tTranslation("userManager.deleteUserSuccess"));
                    callApiGetUsers();
                }, (err) => {
                    handleErrorFunction(err.response.data);
                })
            }
        });
    };

    const resetPasswordUser = (row) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You are about to reset password for user ${row.username}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, reset password user!',
        }).then((result) => {
            if (result.isConfirmed) {
                resetPassword(row.id).then((res) => {
                    setAlertDataFunction("success", tTranslation("userManager.resetPasswordUserSuccess"));
                    callApiGetUsers();
                }, (err) => {
                    handleErrorFunction(err.response.data);
                })
            }
        });
    };

    const handleInactiveUser = (row) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You are about to inactive user ${row.username}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, inactive user!',
        }).then((result) => {
            if (result.isConfirmed) {
                inactiveUser(row.id).then((res) => {
                    setAlertDataFunction("success", tTranslation("userManager.inactiveUserSuccess"));
                    callApiGetUsers();
                }, (err) => {
                    handleErrorFunction(err.response.data);
                })
            }
        });
    };

    const handleActiveUser = (row) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You are about to active user ${row.username}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, active user!',
        }).then((result) => {
            if (result.isConfirmed) {
                activeUser(row.id).then((res) => {
                    setAlertDataFunction("success", tTranslation("userManager.activeUserSuccess"));
                    callApiGetUsers();
                }, (err) => {
                    handleErrorFunction(err.response.data);
                })
            }
        });
    };

    const [data, setData] = useState([]);

    const onUploadSuccess = (res) => {
        setImageUrl(res);
        callApiGetUsers();
    }

    useEffect(() => {
        callApiGetUsers();
    }, [currentPage]);

    function callApiGetUsers() {
        getUsers(currentPage, sizePerPage).then((res) => {
            setData(res.content);
            setTotalPages(res.totalPages);
        }, (err) => {
        })
    }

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
                <title>Image Manager - Admin Dashboard</title>
                 Các meta tags
            </Head>*/}
            <div>
                <Container>
                    <div>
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
                    </div>
                </Container>
            </div>

            {/* Modal hiển thị ảnh full screen */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
                    onClick={() => setIsModalOpen(false)} // Đóng modal khi click ra ngoài
                >
                    <img
                        src={imageUrl}
                        alt="Full Screen Preview"
                        className="max-w-[80%] max-h-[80%] min-h-60 object-contain"
                        onClick={(e) => e.stopPropagation()} // Ngăn sự kiện đóng modal khi click vào ảnh
                    />
                </div>
            )}
            {previewImageModal && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
                    onClick={() => setPreviewImageModal(false)} // Đóng modal khi click ra ngoài
                >
                    <img
                        src={previewImageUrl}
                        alt="Full Screen Preview"
                        className="max-w-[80%] max-h-[80%] min-h-60 object-contain"
                        onClick={(e) => e.stopPropagation()} // Ngăn sự kiện đóng modal khi click vào ảnh
                    />
                </div>
            )}
        </>
    );
}
/*

ImageManager.getLayout = function getLayout(page) {
    return <DefaultLayout>{page}</DefaultLayout>;
};*/
