import React from 'react';
import { Editor } from '@tinymce/tinymce-react';

const CustomEditor = ({initContent}) => {
    return (
        <Editor
            initialValue={initContent}
            apiKey="qkw8z3bob0jx9lq8dwm5irjsm6na8u71e8llt2mgojf2b1tx"
            init={{
                menubar: false,
                plugins: 'autoresize image',  // Kích hoạt plugin autoresize và image
                toolbar: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | outdent indent | link image', // Thêm nút chèn ảnh
                resize: true,  // Cho phép thay đổi kích thước của editor
                // Cấu hình để chèn ảnh từ URL và local
                image_title: true,  // Cho phép nhập title khi chèn ảnh
                automatic_uploads: true, // Tự động tải ảnh lên
                file_picker_types: 'image', // Chỉ cho phép chọn ảnh
                images_upload_url: '/upload', // URL để xử lý upload ảnh lên server
                // Cấu hình chèn ảnh từ URL
                image_uploadtab: true, // Kích hoạt tab Upload và URL
            }}
        />
    );
};

export default CustomEditor;
