import { createContext, useContext, useEffect, useState, type FormEvent, type ReactNode } from "react"
import { useLoginUserMutation, useLogoutUserMutation, useSignupUserMutation } from "../__generated__/graphql"

interface AuthContextProps{
    children:ReactNode
}

type AuthContextType = {
    handleSignup:(e:FormEvent<HTMLFormElement>)=>void;
    handleLogin:(e:FormEvent<HTMLFormElement>)=>void;
    handleLogout:()=>void;
    loading:boolean;
    currentUser:{name:string;email:string;username:string;id:string} | null;
}

const AuthContext = createContext<AuthContextType | null>(null)

// eslint-disable-next-line
export function useAuth(){
    const context = useContext(AuthContext)

    if(!context) throw Error('Context out of boundry!');

    return context;
}

export default function AuthContextProvider({children}:AuthContextProps ){
    const [signup] = useSignupUserMutation()

    const [login] = useLoginUserMutation()

    const [logout] = useLogoutUserMutation()

    const [currentUser,setCurrentUser] = useState<{name:string;email:string;id:string;username:string} | null>(null)

    const [loading,setLoading] = useState(true)

    async function handleSignup(e:FormEvent<HTMLFormElement>){
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        alert(JSON.stringify(Object.fromEntries(formData.entries())))
        const {data,errors} = await signup({
            variables: Object.fromEntries(formData.entries()) as {name:string, email:string, username:string,password:string}
        })    
        
        if(errors){
            return alert(JSON.stringify(errors[0].message));
        }

        alert(data?.signupUser?.message)

        if(data?.signupUser?.success){
            localStorage.setItem('currentUser',JSON.stringify(data.signupUser.user))

            if(data.signupUser.user){
                setCurrentUser(data.signupUser.user)
            }

            // navigate('/')
        }

    }

    async function handleLogin(e:FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        const {data,errors} = await login({
            variables: Object.fromEntries(formData.entries()) as {email:string,password:string}
        })    
        
        if(errors){
            alert(JSON.stringify(errors));
        }
        
        alert(JSON.stringify(data?.loginUser?.message))

        if(data?.loginUser?.success){
            localStorage.setItem('currentUser',JSON.stringify(data.loginUser.user))

            if(data.loginUser.user){
                setCurrentUser(data.loginUser.user)
            }

            // navigate('/')
        }
    }

    async function handleLogout(){
        const res = await logout();

        if(res.data?.logoutUser){
            alert('Logout successfuly')

            localStorage.removeItem('currentUser');

            setCurrentUser(null);
    
            // navigate('/login')
        }
        
    }

    useEffect(()=>{
        const user = localStorage.getItem('currentUser');
        
        if(user){
            setCurrentUser(JSON.parse(user));
        }

        setLoading(false)
    },[])

    return(
        <AuthContext.Provider value={{handleSignup,handleLogin,handleLogout,loading,currentUser}}>
            {children}
        </AuthContext.Provider>
    )
}