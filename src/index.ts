import express from 'express';
import cors from 'cors';
// import records from "./routes/record.js";

//highlight-start
import gql from "graphql-tag";
import { ApolloServer } from '@apollo/server';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { expressMiddleware } from '@as-integrations/express5';
import resolvers from "./resolver.js";
import { readFileSync } from "fs";
import { Request, Response } from "express";
import path from 'path';

export type MyContext = {
    req: Request;
    res: Response;
};
//highlight-end

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

//highlight-start
const typeDefs = gql(
    readFileSync("./src/schema.graphql", {
        encoding: "utf-8",
    })
);

const server = new ApolloServer<MyContext>({
    // schema: buildSubgraphSchema({ typeDefs, resolvers }),
    resolvers,
    typeDefs,
    
});
// Note you must call `start()` on the `ApolloServer`
// instance before passing the instance to `expressMiddleware`
await server.start();
//highlight-end

// app.use("/record", records);

app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server,{context: async({req,res})=> ({req,res})}),
);

const feDistFolder = path.join(process.cwd(),'fe/dist')

app.use(express.static(feDistFolder))

app.get('/*wildcard',(req,res)=>{
    res.sendFile(path.join(feDistFolder,'index.html'));
})

// start the Express server
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});