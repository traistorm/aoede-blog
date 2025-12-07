import { useState } from "react";
import { FiCheckSquare, FiSquare } from "react-icons/fi";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";

interface CheckboxWithConfirmProps {
    row: {
        id: number;
        postedToday: boolean;
        [key: string]: any;
    };
}

const CheckboxWithConfirm: React.FC<CheckboxWithConfirmProps> = ({ row }) => {
    const [checked, setChecked] = useState<boolean>(row.postedToday);

    const handleClick = () => {
        confirmAlert({
            title: checked ? "Bỏ đánh dấu hôm nay?" : "Đánh dấu đã đăng hôm nay?",
            message: checked
                ? "Bạn có chắc muốn hủy trạng thái đăng bài hôm nay?"
                : "Xác nhận rằng hôm nay bạn đã đăng bài vào group này?",
            buttons: [
                {
                    label: "Xác nhận",
                    onClick: () => {
                        try {
                            /*if (!checked) {
                                await facebookGroupPostService.create({
                                    groupId: row.id,
                                    date: new Date()
                                });
                                toast.success("Đã đánh dấu đã đăng!");
                            } else {
                                await facebookGroupPostService.deleteByGroupIdToday(row.id);
                                toast.success("Đã bỏ đánh dấu.");
                            }*/

                            setChecked(!checked);

                        } catch (e) {
                            toast.error("Lỗi rồi bro!");
                        }
                    }
                },
                { label: "Hủy", onClick: () => {} }
            ]
        });
    };

    return (
        <button
            onClick={handleClick}
            className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            title="Đánh dấu đã đăng hôm nay"
        >
            {checked ? (
                <FiCheckSquare size={20} className="text-purple-600" />
            ) : (
                <FiSquare size={20} className="text-gray-500" />
            )}
        </button>
    );
};

export default CheckboxWithConfirm;
