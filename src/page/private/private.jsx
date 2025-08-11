import { useContext } from "react"
import { Usercontext } from "../../Context/useContext"
import { Navigate, Outlet } from "react-router-dom"


export default function Private(){

    const {currentUser} = useContext(Usercontext)


    if(!currentUser){
        return <Navigate to='/'/>
    }

    return(
        <>
            <Outlet/>
        </>
    )
}