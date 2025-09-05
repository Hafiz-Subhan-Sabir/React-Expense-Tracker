import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedLayout : React.FC = ()=>{
    const {user} = useAuth();
    if(!user){
        console.log(`Protected User: ${user}`);
        return <Navigate to="/login" replace/>
    }
    return <Outlet />
};

export default ProtectedLayout;

