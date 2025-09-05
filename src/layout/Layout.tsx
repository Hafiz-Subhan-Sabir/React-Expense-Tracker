import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

const Layout: React.FC = ()=>{
    return(
        <div className="h-screen">
            <Navbar />
            <div className="flex justify-start ">
                <Sidebar />
                <main className="ml-2">
                    <Outlet />
                </main>
            </div>
            <Footer />
        </div>
    )
};

export default Layout;