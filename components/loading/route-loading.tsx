import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "./route-loading.module.scss";

export default function RouteLoading() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const start = () => setLoading(true);
        const end = () => setLoading(false);

        router.events.on("routeChangeStart", start);
        router.events.on("routeChangeComplete", end);
        router.events.on("routeChangeError", end);

        return () => {
            router.events.off("routeChangeStart", start);
            router.events.off("routeChangeComplete", end);
            router.events.off("routeChangeError", end);
        };
    }, [router]);

    if (!loading) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.atomic}>
                <div className={styles.nucleus} />

                <div className={`${styles.orbit} ${styles.orbitRed}`}>
                    <div className={`${styles.electron} ${styles.red}`} />
                </div>

                <div className={`${styles.orbit} ${styles.orbitGreen}`}>
                    <div className={`${styles.electron} ${styles.green}`} />
                </div>

                <div className={`${styles.orbit} ${styles.orbitBlue}`}>
                    <div className={`${styles.electron} ${styles.blue}`} />
                </div>
            </div>
        </div>
    );
}
