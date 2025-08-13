import type { ReactNode } from "react"
import { ApolloProvider} from '@apollo/client'
import { client } from "../apollo/client"

interface ApolloProviderProps{
    children:ReactNode
}

export default function ApolloProviderWrap({children}:ApolloProviderProps ){
    return(
        <ApolloProvider client={client}>
            {children}
        </ApolloProvider>
    )
}