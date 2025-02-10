const fs = require('fs');
const path = require('path');

const axios = require('axios');

// Hàm đọc và phân tích nội dung tệp .env
const readEnvFile = (filePath) => {
    try {
        const envContent = fs.readFileSync(filePath, 'utf-8');
        const envVariables = envContent.split('\n').reduce((acc, line) => {
            if (line && !line.startsWith('#')) {
                const [key, value] = line.split('=');
                acc[key.trim()] = value.trim();
            }
            return acc;
        }, {});

        return envVariables;
    } catch (err) {
        console.error('Error reading .env file:', err);
        return null;
    }
};

// Tìm tệp .env trong thư mục hiện tại
const findEnvFile = () => {
    const envFiles = ['.env', '.env.local', '.env.production'];
    for (const file of envFiles) {
        const filePath = path.join(__dirname, file);  // Đảm bảo đường dẫn đúng
        if (fs.existsSync(filePath)) {
            console.log(`Found environment file: ${file}`);
            return readEnvFile(filePath); // Đọc tệp đầu tiên tìm thấy
        }
    }
    console.error('No .env file found.');
    return null;
};
// Tìm và đọc tệp môi trường
const envVariables = findEnvFile();
const domain = envVariables['NEXT_PUBLIC_DOMAIN'] || 'https://yourdomain.com';
const apiHost = envVariables['NEXT_PUBLIC_API_HOST'] || 'https://yourdomain.com:10000';

const fetchArticles = async () => {
    try {
        const response = await axios.get(`${apiHost}/api/post/get-all-posts`); // Đổi API đúng với backend của bạn
        return response.data; // Giả sử API trả về danh sách bài viết dạng [{ slug: '...', title: '...' }]
    } catch (err) {
        console.log("Error fetching articles...");
        // console.error('Error fetching articles:', err);
        return [];
    }
};

// Kiểm tra và sử dụng biến môi trường
if (envVariables) {
    // Tạo sitemap
    const generateSitemap = async () => {
        const staticUrls = [
            { loc: '/', priority: 0.5 },
            { loc: '/about', priority: 0.5 },
            { loc: '/contact', priority: 0.5 },
            { loc: '/login', priority: 0.5 },
            { loc: '/404', priority: 0.5 },
        ];

        // Gọi API lấy danh sách bài viết
        const articles = await fetchArticles();

        // Thêm danh sách bài viết vào sitemap
        const articleUrls = articles.map(article => ({
            loc: `/article/${article.titleUrl}`,
            priority: article.priority? article.priority : 0.5,
        }));

        const urls = [...staticUrls, ...articleUrls];

        // Chuyển đổi danh sách URL thành XML
        const xmlContent = urls
            .map(url => `
        <url>
          <loc>${domain}${url.loc}</loc>
          <priority>${url.priority}</priority>
        </url>
      `)
            .join('');

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${xmlContent}
    </urlset>`;

        return sitemap;
    };

// Tạo sitemap sau khi có dữ liệu từ API
    (async () => {
        const sitemapContent = await generateSitemap();
        fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), sitemapContent);
        console.log('Sitemap has been generated and saved to public/sitemap.xml');
    })();
} else {
    console.error('Failed to load environment variables.');
}
