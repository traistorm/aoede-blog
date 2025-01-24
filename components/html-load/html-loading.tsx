import React, { useEffect } from 'react';
import lozad from 'lozad';

interface HtmlLoadingProps {
    htmlContent?: string;
    className?: string;
}

const HtmlLoading: React.FC<HtmlLoadingProps> = ({ htmlContent, className }) => {
    useEffect(() => {
        const observer = lozad('.lozad', {
            loaded: (el) => {
                el.classList.add('loaded'); // Thêm hiệu ứng sau khi ảnh được tải
            },
        });

        observer.observe(); // Khởi động Lozad.js
    }, []);

    const processHtml = (html: string): string => {
        // Sử dụng DOMParser để chỉnh sửa HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Chuyển đổi tất cả thẻ <img>
        doc.querySelectorAll('img').forEach((img) => {
            if (img.src) {
                img.setAttribute('data-src', img.src); // Chuyển src thành data-src
                img.removeAttribute('src'); // Xóa src để ngăn tải ngay lập tức
                img.classList.add('lozad'); // Thêm class để Lozad.js nhận diện
            }
        });
        // console.log(doc)

        return doc.body.innerHTML; // Trả về HTML đã chỉnh sửa
    };

    return (
        <div
            className={`lazy-html-content ${className}`}
            dangerouslySetInnerHTML={{ __html: processHtml(htmlContent) }}
        />
    );
};

export default HtmlLoading;