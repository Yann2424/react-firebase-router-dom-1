import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Usercontext } from "../Context/useContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase-config";


export default function Navbar(){

    const {toogleModals,modalState} = useContext(Usercontext)
    
    const navigate =useNavigate()
    const logOut = async ()=>{
        try{
            await signOut(auth)
            navigate('/')
        }catch{
            alert('for some reason we can deconnect,  please check your internet connexion and retry')
        }
    }
    
    return(
             <nav className="w-full flex justify-between bg-slate-50">
              <Link to='/' className="text-slate-900 px-3 py-3 text-xl flex justify-center items-center ">
                  Authjs
              </Link>
             <div className="flex justify-between pt-2 mb-3 gap-3">
                    <button onClick={()=> toogleModals('signUp')} className="bg-blue-500 px-3 py-3 hover:bg-blue-700">
                    Sign Up
                    </button>
                  <button onClick={()=> toogleModals('signIn')} className="bg-blue-500 px-3 py-3 hover:bg-blue-700">
                      Sign In
                   </button>
                    <button 
                    onClick={logOut}
                    className="bg-red-500 px-3 py-3 mr-2 hover:bg-red-600">
                     Log Out
                    </button>
                </div>
            </nav>  
    )
}