import React, {createContext, useContext, useState} from "react";

type User = {
    name: string;
    email: string;
    password: string;
}

type AuthProps = {
    user: User | null;
    login: (u: User) => void;
    logout: ()=> void;
}

const AuthContextCre = createContext<AuthProps | null>(null);

const AuthContextPro : React.FC<{children: React.ReactNode}> = ({children})=>{
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved):null;
    });
    
    const login = (u: User)=>{
        setUser(u);
        localStorage.setItem("user", JSON.stringify(u));
    }
    
    const logout = ()=>{
        setUser(null);
        localStorage.removeItem("user");
    }

    return(
        <AuthContextCre.Provider value={ {user, login, logout}}>
            {children}
        </AuthContextCre.Provider>
    )
}

export default AuthContextPro;

export const useAuth = () =>{
    const ctx = useContext(AuthContextCre);
    if(!ctx) throw new Error("UseAuth must be used inside Auth Context Pro");
    return ctx;
} 
