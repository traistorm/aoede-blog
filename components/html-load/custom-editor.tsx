import React from 'react';
import { Editor } from '@tinymce/tinymce-react';

const CustomEditor = ({ initContent, onChange }) => {
    const handleEditorChange = (newContent) => {
        if (onChange) {
            onChange(newContent);
        }
    };

    return (
        <Editor
            initialValue={initContent}
            tinymceScriptSrc= "/tinymce/js/tinymce/tinymce.min.js"
            init={{
                menubar: false,
                plugins: 'autoresize image',  // Kích hoạt plugin autoresize và image
                toolbar: 'undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | outdent indent | link image', // Thêm nút chèn ảnh
                resize: true,  // Cho phép thay đổi kích thước của editor
                image_title: true,  // Cho phép nhập title khi chèn ảnh
                automatic_uploads: true, // Tự động tải ảnh lên
                file_picker_types: 'image', // Chỉ cho phép chọn ảnh
                images_upload_url: '/upload', // URL để xử lý upload ảnh lên server
                image_uploadtab: true, // Kích hoạt tab Upload và URL
                // Đặt đường dẫn tới file tinymce.min.js offline
            }}
            onEditorChange={handleEditorChange}
        />
    );
};

export default CustomEditor;