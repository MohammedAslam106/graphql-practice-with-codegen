import { gql } from '@apollo/client'

export const signupUser = gql`
    mutation SignupUser($name: String!, $username: String!, $email:String!, $password:String!) {
        signupUser(name: $name, username: $username, email: $email, password: $password){
            success
            message
            user{
                id
                name
                username
                email
            }
        }
    }
`

export const loginUser = gql`
    mutation LoginUser($email: String!, $password:String! ){
        loginUser(email:$email,password:$password){
            success
            message
            user{
                id
                name
                username
                email
            }
        }
    }
`

export const createTodo = gql`
    mutation CreateTodo($title: String!, $description:String!, $completed:Boolean!, $userId:ID!){
        createTodo(title: $title, description: $description, completed: $completed, userId:$userId){
            id
            title
            description
            userId
        }
    }
`

export const deleteTodo = gql`
    mutation DeleteTodo($id:ID!){
        deleteTodo(id: $id)
    }
`

export const getTodos = gql`
query GetTodos{
    todos{
        id
        title
        description
        completed
    }
}`

export const updateTodo = gql`
    mutation UpdateTodo($id:ID!, $title: String, $description:String, $completed:Boolean){
        updateTodo(id: $id,title: $title, description:$description, completed:$completed){
            id
            title
            description
            completed
        }
    }
`

export const logoutUser = gql`
    mutation LogoutUser{
        logoutUser
    }
`