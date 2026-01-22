import { createContext , useEffect,useState } from "react";
import axios from 'axios';


export const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null);

    useEffect(()=>{
        const userfxn=async()=>{
            try {
               let usser=await axios.get('http://localhost:5000/auth/user' , {withCredentials:true});
                const data=await usser.data;
                setUser(data);
        } catch (error) {
             console.log(error);
             
        }
    }
    userfxn();
    } ,[])

return(
   <AuthContext.Provider value={{user, setUser}}>
     {children}
   </AuthContext.Provider>
)
}