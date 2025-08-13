import { useAuth } from "../contexts/AuthContext"

export default function Signup( ){
    const {handleSignup:handleSubmit} = useAuth()
    return(
        <div className=' flex flex-col justify-center items-center gap-2 w-full max-w-lg mx-auto min-h-screen'>
            <h1 className=" text-2xl font-bold">Signup</h1>
            <form onSubmit={handleSubmit}>
            <div className=" w-full">
                <label htmlFor="name">Name</label>
                <input placeholder="Name" className=" w-full border px-2 py-1.5 " id="name" name="name" />
            </div>


            <div className=" w-full">
                <label htmlFor="name">username</label>
                <input placeholder="Username" className=" w-full border px-2 py-1.5 " id="username" name="username" />
            </div>


            <div className=" w-full">
                <label htmlFor="name">Email</label>
                <input placeholder="Email" className=" w-full border px-2 py-1.5 " id="email" name="email" />
            </div>

            <div>
                <label htmlFor="name">Password</label>
                <input placeholder="Password" type="password" className=" w-full border px-2 py-1.5 " id="password" name="password" />
            </div>

            <button className=" w-full text-center bg-blue-500 rounded shadow px-4 py-1.5 mt-2">
                Signup
            </button>
            </form>
        </div>
    )
}