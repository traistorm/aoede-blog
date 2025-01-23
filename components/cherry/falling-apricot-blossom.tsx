import React, { useEffect, useState, useRef } from 'react';
import classNames from 'classnames/bind';
import styles from './falling-apricot-blossom.module.scss'; // Đảm bảo file này có cây đào
const cx = classNames.bind(styles);

const ApricotBlossom = () => {
    const [petals, setPetals] = useState([]);
    const intervalRef = useRef<NodeJS.Timeout | null>(null); // Dùng useRef để lưu interval
    const [isTabFocused, setIsTabFocused] = useState(true); // Trạng thái focus của tab

    // Hàm tạo cánh hoa
    const createPetal = () => {
        const right = Math.random() * 15; // Vị trí left ngẫu nhiên từ 0% đến 20%
        const id = Math.random().toString(36).substring(7); // Tạo id ngẫu nhiên cho cánh hoa
        const rotationSpeed = Math.random() * 0.2 + 0.1; // Tốc độ xoay ngẫu nhiên

        setPetals((prevPetals) => [
            ...prevPetals,
            { id, right, top: 100, speed: Math.random() * 1 + 0.5, drift: Math.random() * 0.05, opacity: 1, rotation: 0, rotationSpeed }
        ]);
    };

    // Hàm di chuyển cánh hoa và cập nhật hiệu ứng xoay
    useEffect(() => {
        let animationFrameId: number;

        const updatePetals = () => {
            setPetals((prevPetals) =>
                prevPetals
                    .map((petal) => {
                        const newTop = petal.top + petal.speed;
                        const newRight = petal.right + petal.drift;
                        const newRotation = petal.rotation + petal.rotationSpeed; // Cập nhật góc xoay

                        if (newTop >= window.innerHeight) {
                            return null;
                        }

                        return { ...petal, top: newTop, right: newRight, rotation: newRotation };
                    })
                    .filter((petal) => petal !== null)
            );

            animationFrameId = requestAnimationFrame(updatePetals); // Đệ quy để tiếp tục cập nhật
        };

        animationFrameId = requestAnimationFrame(updatePetals); // Bắt đầu cập nhật

        return () => cancelAnimationFrame(animationFrameId); // Hủy khi component unmount
    }, []);

    // Tạo cánh hoa mỗi 2 giây
    useEffect(() => {
        // Hàm tạo cánh hoa khi tab focus
        const startCreatingPetals = () => {
            if (!intervalRef.current) {
                intervalRef.current = setInterval(() => {
                    createPetal();
                }, 2000); // Tạo mỗi cánh hoa mỗi 2s
            }
        };

        // Hàm dừng tạo cánh hoa khi tab không focus
        const stopCreatingPetals = () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };

        // Sự kiện khi tab bị mất hoặc lấy focus
        const handleVisibilityChange = () => {
            if (document.hidden) {
                stopCreatingPetals(); // Tab không còn focus thì dừng tạo cánh hoa
                setIsTabFocused(false); // Cập nhật trạng thái là không focus
            } else {
                startCreatingPetals(); // Tab focus lại thì tiếp tục tạo cánh hoa
                setIsTabFocused(true); // Cập nhật trạng thái là focus lại
            }
        };

        // Gắn sự kiện visibilitychange vào document
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Bắt đầu tạo cánh hoa ngay khi component mount
        startCreatingPetals();

        // Dọn dẹp khi component unmount
        return () => {
            stopCreatingPetals(); // Dừng interval khi component unmount
            document.removeEventListener('visibilitychange', handleVisibilityChange); // Gỡ sự kiện
        };
    }, []);

    return (
        <div className={"2xl:block hidden"}>
            <div className={cx('falling-cherry-blossom')}>
                <div className={cx('branch')}>
                    <img
                        className={cx('branch-image')}
                        src="https://hanoicomputercdn.com/media/lib/13-01-2025/hoa-mai.png"
                        alt="Branch"
                    />
                </div>
                <div className={cx('light')}>
                    <img
                        className={cx('branch-image')}
                        src="https://hanoicomputercdn.com/media/lib/13-01-2025/denlong.png"
                        alt="light"
                    />
                </div>

                {/* Lặp qua các cánh hoa */}
                {petals.map((petal) => (
                    <div
                        key={petal.id}
                        className={cx('petal')}
                        style={{
                            right: `${petal.right}%`,
                            top: `${petal.top}px`,
                            opacity: petal.opacity,
                            transform: `rotate(${petal.rotation}deg)`, // Thêm hiệu ứng xoay vào style
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ApricotBlossom;
