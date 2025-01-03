// next-sitemap.js
module.exports = {
    siteUrl: process.env.NEXT_PUBLIC_DOMAIN, // Lấy domain từ biến môi trường
    generateRobotsTxt: true, // Tạo file robots.txt
    changefreq: 'daily', // Tần suất thay đổi của các trang
    priority: 0.7, // Mức độ ưu tiên mặc định
    sitemapSize: 5000, // Số lượng URL tối đa trong mỗi file sitemap
    transform: async (config, url) => {
        return {
            loc: url, // URL của trang
            lastmod: new Date().toISOString(), // Ngày cập nhật của trang
            changefreq: 'daily', // Tần suất thay đổi
            priority: url === `${process.env.NEXT_PUBLIC_DOMAIN}/` ? 1.0 : 0.7, // Độ ưu tiên cho trang chủ
        };
    },
    additionalPaths: async (config) => {
        const dynamicPages = [
            '/article/article-1', // URL động ví dụ
            '/article/article-2',
            '/author/john-doe',
        ];

        return dynamicPages.map((url) => ({
            loc: `${process.env.NEXT_PUBLIC_DOMAIN}${url}`, // Chú ý đường dẫn đầy đủ
            lastmod: new Date().toISOString(),
        }));
    },
};