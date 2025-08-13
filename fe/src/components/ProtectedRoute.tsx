import {Navigate, Outlet} from 'react-router'
import { useAuth } from "../contexts/AuthContext"
import { Loader2 } from 'lucide-react'
// import { getCookie } from '../lib/helper'


export default function ProtectedRoute( ){
    const {loading,currentUser} = useAuth()

    // const token = getCookie('token')

    // alert(token)

    if(loading){
        return(
            <div className=' w-full min-h-screen justify-center items-center flex'>
                <Loader2 size={20} className=' animate-spin' />
            </div>
        )
    }

    return(currentUser==null ? <Navigate to={'/login'} /> : <Outlet/>)
}