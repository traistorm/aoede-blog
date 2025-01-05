const fs = require('fs');
const path = require('path');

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

// Kiểm tra và sử dụng biến môi trường
if (envVariables) {
    const domain = envVariables['NEXT_PUBLIC_DOMAIN'] || 'https://yourdomain.com';

    // Tạo sitemap
    const generateSitemap = () => {
        const urls = [
            { loc: '/', priority: 1.0 },
            { loc: '/about', priority: 0.8 },
            { loc: '/contact', priority: 0.8 },
            { loc: '/login', priority: 0.7 },
            // Các dynamic URL giả định (sử dụng slug bài viết và tác giả)
            { loc: '/article/centurions-in-age-of-empires-de:-strengths,-weaknesses,-and-strategies', priority: 0.6 },
            { loc: '/article/choson-war-in-aoe-de:-strategies-and-tips-for-success', priority: 0.6 },
            { loc: '/author/traistorm', priority: 0.6 },
            // URL lỗi
            { loc: '/404', priority: 0.1 },
        ];

        // Chuyển đổi danh sách URL thành định dạng XML
        const xmlContent = urls
            .map(url => `
        <url>
          <loc>${domain}${url.loc}</loc>
          <priority>${url.priority}</priority>
        </url>
      `)
            .join('');

        // Tạo nội dung đầy đủ cho sitemap.xml
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${xmlContent}
    </urlset>`;

        return sitemap;
    };

    // Ghi sitemap vào tệp sitemap.xml
    const sitemapContent = generateSitemap();
    fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), sitemapContent);
    console.log('Sitemap has been generated and saved to public/sitemap.xml');
} else {
    console.error('Failed to load environment variables.');
}
