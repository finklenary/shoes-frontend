import Footer from "../sections/Footer";
import Navbar from "../sections/Navbar";
import type { ReactNode } from "react";

type MainLayoutProps = {
    children: ReactNode;
};

function MianLayout({ children }: MainLayoutProps) {
    return (
        <>
            <Navbar />
            <main className="w-full bg-gray-900 px-[100px]">{children}</main>
            <Footer />
        </>
    );
}
export default MianLayout;