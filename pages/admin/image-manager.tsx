import React, {useEffect, useState} from "react";
import UploadImage from "../../components/ui/upload-image";
import Table from "../../components/table/table";
import DefaultLayout from "../../layout/defaultlayout/default-layout";
import Container from "../../components/container";
import Head from "next/head";
import classNames from "classnames/bind";
import styles from "./image.manager.module.scss";
import {useTranslation} from "react-i18next";
import {deleteImage, getImageUploaded} from "../../api/file.api";
import Swal from 'sweetalert2';
import {Tooltip} from "react-tooltip";
import {useSelector} from "react-redux";
import {RootState} from "../../model/model";
import {useRouter} from "next/router";

const cx = classNames.bind(styles);

export default function ImageManager({ setAlertDataFunction, handleErrorFunction }): JSX.Element {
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

    const handlePreviewImage = (data) => {
        setPreviewImageUrl(data.imageUrl);
        setPreviewImageModal(true);
    };

    const [currentPage, setCurrentPage] = useState<number>(0);
    const [sizePerPage, setSizePerPage] = useState<number>(10);
    const [totalPages, setTotalPages] = useState(0);

    const columns = [
        { key: "fileName", label: tTranslation("imageManager.fileName") },
        { key: "imageType", label: tTranslation("imageManager.imageType") },
        { key: "used", label: tTranslation("imageManager.status"), body: (row) => (row.used ? tTranslation("imageManager.usedYes") : tTranslation("imageManager.usedNo")) },
        {
            key: "action",
            label: tTranslation("imageManager.action"),
            body: (row, index) => (
                <div className="">
                    {/* Delete Button */}
                    <button
                        data-tooltip-id={`tooltip-delete-${index}`}
                        data-tooltip-content={tTranslation("imageManager.deleteImage")}
                        className="btn btn-danger btn-sm d-flex align-items-center gap-1 mr-3"
                        onClick={() => handleDelete(row)}
                    >
                        <i className="bi bi-trash text-red-500 hover:text-blue-500"></i>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-delete-${index}`} />

                    {/* View Button */}
                    <button
                        data-tooltip-id={`tooltip-view-${index}`}
                        data-tooltip-content={tTranslation("imageManager.previewImage")}
                        className="btn btn-primary btn-sm d-flex align-items-center gap-1"
                        onClick={() => handlePreviewImage(row)}
                    >
                        <i className="bi bi-eye text-green-500 hover:text-blue-500"></i>
                    </button>
                    <Tooltip className="z-50" id={`tooltip-view-${index}`} />
                </div>
            ),
        }
    ];

    const handleDelete = (row) => {
        Swal.fire({
            title: 'Are you sure?',
            text: `You are about to delete ${row.fileName}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                deleteImage(row.imageType, row.fileName).then((res) => {
                    setAlertDataFunction("success", tTranslation("imageManager.deleteImageSuccess"));
                    callApiGetImages();
                }, (err) => {
                    handleErrorFunction(err.response.data);
                })
            }
        });
    };

    const [data, setData] = useState([]);

    const onUploadSuccess = (res) => {
        setImageUrl(res);
        callApiGetImages();
    }

    useEffect(() => {
        callApiGetImages();
    }, [currentPage]);

    function callApiGetImages() {
        getImageUploaded(currentPage, sizePerPage).then((res) => {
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
            <Head>
                <title>Image Manager - Admin Dashboard</title>
                {/* Các meta tags */}
            </Head>
            <div>
                <Container>
                    <div className="space-y-6 mb-5">
                        {/* Upload Image Component */}
                        <div className="grid grid-cols-[auto,1fr] gap-4 items-center">
                            {/* Upload Image Component */}
                            <div className="self-center">
                                <UploadImage
                                    setAlertDataFunction={setAlertDataFunction}
                                    value={null}
                                    placeholder="Choose a Image"
                                    error={null}
                                    field="thumbnailImageUrl"
                                    onFocus={() => {
                                    }}
                                    onUploadSuccess={onUploadSuccess}
                                    previewImage={false}
                                    type={"blogs-images"}
                                />
                            </div>

                            {/* Hiển thị Preview và URL nếu có */}
                            {imageUrl && (
                                <div className="space-y-4">
                                    {/* URL và Nút Copy */}
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="text"
                                            value={imageUrl}
                                            readOnly
                                            className="border p-2 w-full rounded-md bg-gray-50 text-gray-600"
                                        />
                                        <button
                                            onClick={handleCopyUrl}
                                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                                        >
                                            <i className="bi bi-link-45deg"></i>
                                        </button>
                                    </div>
                                    {isCopied && (
                                        <p className="text-green-500 text-sm">
                                            {tTranslation("imageManager.copiedLink")}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                        {imageUrl && (
                            <div className="space-y-4">
                                {/* Preview Image */}
                                <div className="border p-3 rounded-md">
                                    <p className="text-gray-500 text-sm mb-2">Preview</p>
                                    <img
                                        src={imageUrl}
                                        alt="Preview"
                                        className="w-full max-h-96 object-cover rounded-md cursor-pointer"
                                        onClick={() => setIsModalOpen(true)} // Mở modal khi click
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <h1 className="text-xl font-bold mb-4">{tTranslation("imageManager.imageListUploaded")}</h1>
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

ImageManager.getLayout = function getLayout(page) {
    return <DefaultLayout>{page}</DefaultLayout>;
};