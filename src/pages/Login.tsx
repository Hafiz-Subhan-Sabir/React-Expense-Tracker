import React, {useState} from "react";
import { useAuth } from "../context/AuthContext";
import Users from "../data/Users";
import { useNavigate } from "react-router-dom";

const Login: React.FC = ()=>{
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const {login} = useAuth();
    const user = Users.find(
        (u) => name === u.name && email === u.email && password === u.password
    );
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(user){
        login(user);
        navigate("/dashb");
        }
        else{
        setError("Invalid Email & Password");
        } 
    }
    return(
        <div>
            <div>
              <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg space-y-4">
                <h2 className="text-2xl font-bold text-center">Login</h2>
                <div>
                    <label className="block mb-1">Name</label>
                    <input type="text" className="w-full p-2 border rounded" value={name} placeholder="Enter Name: " onChange={(e) => setName(e.target.value)}/>
                </div>
                <div>
                    <label className="block mb-1">Email</label>
                    <input type="email" className="w-full p-2 border rounded" value={email} placeholder="Enter Email: " onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div>
                    <label className="block mb-1">Password</label>
                    <input type="password" className="w-full p-2 border rounded"  value={password} placeholder="Enter Password: " onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-800">Log in</button>
                </form>
                {error && <p className="text-red-600">{error}</p>}
            </div>
        </div>
    )
}

export default Login;

