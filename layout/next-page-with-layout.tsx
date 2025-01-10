import { NextPage } from "next";
import { ReactNode } from "react";

// Định nghĩa kiểu NextPage với phương thức getLayout
export type NextPageWithLayout<P = {}> = NextPage<P> & {
    getLayout?: (page: ReactNode) => ReactNode;
};