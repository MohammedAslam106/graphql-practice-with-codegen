import db from "../db/connection.js";
import { QueryResolvers, Todo, User } from "../generated/graphql.js";
import { ObjectId, WithId } from "mongodb";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const queryResolvers:QueryResolvers = {
    user:async(_:unknown,{id})=>{
        const collection = db.collection<WithId<User>>('users');
        const user= await collection.findOne({id:id});
        // console.log(36,user)
        return user
    },

    users:async()=>{
        const collection = db.collection<User>('users');
        return await collection.find({}).toArray();
    },

    todo:async (_,{id})=>{
        const collection = db.collection<Todo>("todos");
        const query = {id:id };
        return await collection.findOne(query);
    },

    todos: async ()=>{
        const collection = db.collection<Todo>("todos");
        return await collection.find({}).toArray();
    }
}