import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import api from "../../api/api";

function AuthProvider({children}){
    const [currentUser,setCurrentUser] = useState(null);

    useEffect(()=>{
        const loadUser = ()=>{
            const stored = localStorage.getItem("user");
            if(stored) setCurrentUser(JSON.parse(stored));
        }
        loadUser()
    },[])

    const loginUser=async(email,password)=>{
        try{
            const res = await api.post('/login',{email,password});
            localStorage.setItem('user',JSON.stringify(res.data))
            setCurrentUser(res.data)
            return {success:true}
        }catch(err){
            console.log(err)
            return {
                success:false,
                message:err.response?.data?.message || "login failed"
            }
        }
    }
    const signupUser = async(name,email,password,mobile)=>{
        try{
            const res = await api.post("/signup",{name,email,password,mobile})
            localStorage.setItem("user",JSON.stringify(res.data));
            setCurrentUser(res.data);
            return {success:true}
        }catch(err){
            setCurrentUser(null);
            localStorage.removeItem("user");
            return{
                success:false,
                message:err.response?.data?.message || "sign up failed"
            }
        }
    }

    const logoutUser =()=>{
        setCurrentUser(null);
        localStorage.removeItem("user")
    }
    return(
        <AuthContext.Provider
        value={{
            loginUser,
            logoutUser,
            currentUser,
            signupUser,
            setCurrentUser
            }}
            >
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;