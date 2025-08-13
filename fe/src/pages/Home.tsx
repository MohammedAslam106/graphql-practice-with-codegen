import { type Reference, gql } from "@apollo/client"
// import { createTodo, deleteTodo, getTodos, updateTodo } from "../apollo/queries"
import { Loader2, Trash2 } from "lucide-react";
import { type FormEvent, } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useCreateTodoMutation, useDeleteTodoMutation, useGetTodosQuery, useUpdateTodoMutation } from "../__generated__/graphql";


export default function Home() {
    const { data, loading } = useGetTodosQuery()
    if (loading) {
        return (
            <div className=" w-full min-h-screen flex justify-center items-center">
                <Loader2 size={20} className=" animate-spin" />
            </div>
        )
    }
    return (
        <div className=" min-h-screen w-full max-w-xl mx-auto flex justify-center items-center flex-col gap-2">
            <div className=" w-full flex justify-between items-center gap-4">
                <h1 className=' text-2xl  font-bold'>Todos</h1>
                <LogoutBtn/>
            </div>
            <CreateTodoForm />
            <div className=" w-full px-4 py-2 shadow rounded-2xl border">
                {
                    data?.todos?.map((todo) => {
                        if(!todo) return null;
                        return (
                            <Todo id={todo.id} key={todo.id} title={todo.title} description={todo.description} completed={todo.completed} />
                        )
                    })
                }
            </div>
        </div>
    )
}


function Todo({ id, title, description, completed }: { id: string; title: string, description: string, completed: boolean; }) {

    const [todoUpdator, { loading: updateTodoLoader}] = useUpdateTodoMutation({
        // Update Apollo cache instantly after checkbox change
        update(cache, { data }) {
            if (!data?.updateTodo) return;
            cache.writeFragment({
                id: `Todo:${id}`,
                fragment: gql`
                    fragment CompletedTodo on Todo {
                    completed
                    }
                `,
                data: { completed: data.updateTodo.completed }
            });
        },
    })

    const [todoDeletor, { loading: deleteTodoLoader }] = useDeleteTodoMutation({
        update: (cache, { data }) => {
            if (!data?.deleteTodo) return;

            cache.modify({
                fields:{
                    todos(existingTodos: readonly Reference[] = []){
                        return existingTodos.filter((t)=>{
                            if(t.__ref!==`Todo:${id}`){
                                return t
                            }
                        })
                    }
                }
            })
        }
    })

    return (
        <div className=" w-full px-2 py-1.5 border shadow-2xs">
            <div className=" flex justify-between items-center w-full">
                <p>
                    {title}
                </p>

                <div className=" flex justify-center items-center gap-4">
                    {
                        !updateTodoLoader ?
                            <input id="completed" name="completed" type="checkbox" checked={completed} 
                            onChange={async (e) => {
                                e.preventDefault()
                                await todoUpdator({ variables: { id: id, completed: e.target.checked } })
                            }} />
                            :
                            <Loader2 size={15} className=" animate-spin" />
                    }

                    <button
                        onClick={async () => {
                            await todoDeletor({ variables: { id: id } })
                        }}>
                        {deleteTodoLoader ? <Loader2 size={15} className=" animate-spin" /> : <Trash2 size={20} />}
                    </button>

                </div>


            </div>
            <p>
                {description}
            </p>
        </div>
    )
}


function CreateTodoForm() {
    const {currentUser} = useAuth()
    const [trigger, { loading }] = useCreateTodoMutation({
        update: (cache, { data }) => {
            if (!data?.createTodo) return;

            cache.modify({
                fields: {
                    todos(existingTodos: readonly Reference[] = []) {
                        return [...existingTodos, data.createTodo] as Reference[];
                    }
                }
            })
        }
    })
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)

        if(!currentUser){
            return null
        }

        await trigger({ variables: { ...Object.fromEntries(formData.entries()), completed: formData.get('completed') === 'on', userId: currentUser.id } as {userId:string;title:string,description:string;completed:boolean} })

        // await refetch()

        form.reset();
    }
    return (
        <div className=" w-full my-5 border px-4 py-2.5 rounded-lg shadow">
            <form onSubmit={handleSubmit} className=" space-y-5">
                <div className=" w-full">
                    <label htmlFor="title">Title</label>
                    <input placeholder="Title" type="text" name="title" className=" w-full border px-2 py-1.5" />
                </div>

                <div className=" w-full">
                    <label htmlFor="description">Description</label>
                    <input placeholder="Description" type="text" name="description" className=" w-full border px-2 py-1.5" />
                </div>

                <div className=" w-full flex justify-start items-center gap-5">
                    <label className=" " htmlFor="title">Completed</label>
                    <input type="checkbox" name="completed" className=" border px-2 py-1.5" />
                </div>

                <button className=" w-full border bg-blue-400 rounded-lg px-4 py-1.5">
                    {loading ? <Loader2 className=" animate-spin" /> : 'Create Todo'}
                </button>
            </form>
        </div>
    )
}

function LogoutBtn(){
    const {handleLogout}= useAuth()
    return (
        <button className=" px-4 py-1.5 rounded shadow bg-slate-900 text-white font-semibold" onClick={()=>{
            handleLogout()
        }}>
            Logout
        </button>
    )
}