import { server } from "@/main";
import axios from "axios";
import Cookies from "js-cookie";
import { createContext, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [btnloading, setBtnLoading] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  async function loginUser(email, navigate) {
    setBtnLoading(true);
    try {
      const res= await axios.post(`${server}/api/user/login`,{
        email
      })
      toast.success(res.data.message)
      localStorage.setItem("email",email)
      navigate("/verify")
      setBtnLoading(false)
    
    } catch (error) {
      toast.error(error.response.data.message)
      setBtnLoading(false)
    }
  }

   async function verifyUser(otp, navigate,fetchCart) {
    setBtnLoading(true);
    const email = localStorage.getItem('email')
    try {
      const res = await axios.post(`${server}/api/user/verify`,{
        email,otp
      })
      toast.success(res.data.message)
      localStorage.clear()
      navigate("/")
      setBtnLoading(false)
      setIsAuth(true)
      setUser(res.data.user)
        Cookies.set("token",res.data.token,{
        expires:15,
        secure:true,
        path:"/"
      })
      fetchCart()
    } catch (error) {1``
      toast.error(error.response.data.message)
      setBtnLoading(false)
    }
  }
  async function fetchUser(){
    try {
      const res = await axios.get(`${server}/api/user/me`,{
        headers:{
          token:Cookies.get("token")
        }
      })

      setIsAuth(true)
      setUser(res.data)
      setLoading(false)
    } catch (error) {
      console.log(error);
      setIsAuth(false);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  function logoutUser(navigate,setTotalItem){
    Cookies.set("token",null)
    setUser("")
    setIsAuth(false)
    navigate("/login");
    toast.success("Logged Out");
   setTotalItem(0)
  }
  
  return (
    <UserContext.Provider value={{ user, loading, btnloading, isAuth,loginUser,verifyUser,logoutUser }}>
      {children}
      <Toaster/>
    </UserContext.Provider>
  );
};
export const UserData = () => useContext(UserContext);
