import db from "../db/connection.js";
import { MutationResolvers, Todo, User } from "../generated/graphql.js";
import { ObjectId, WithId } from "mongodb";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const mutationResolvers:MutationResolvers={
    createTodo:async(_,{completed,description,title,userId})=>{
        const collection = db.collection("todos");
        const insert = await collection.insertOne({ title, description, completed, userId });
        if (insert.acknowledged) {
            return { title, description, userId, completed, id: insert.insertedId.toString() };
        }
        return null;
    },

    updateTodo:async(_,{id,completed,description,title})=>{
        const query = { _id:new ObjectId(id) };
        const collection = db.collection("todos");

        const updateFields: Partial<Todo> = {};

        if (title !== undefined && title!==null) updateFields.title = title;
        if (description !== undefined && description!==null) updateFields.description = description;
        if (completed !== undefined && completed!==null) updateFields.completed = completed;

        // console.log(updateFields)
        const update = await collection.updateOne(query, {
            $set: updateFields,
        });

        // console.log(update)

        if (update.acknowledged) {
            return await collection.findOne<Todo>(query);
        }
        return null;
    },

    deleteTodo:async(_,{id})=>{
        const collection = db.collection("todos");
        const dbDelete = await collection.deleteOne({ _id: new ObjectId(id) });
        return dbDelete.acknowledged && dbDelete.deletedCount === 1;
    },

    signupUser:async(_,{email,name,password,username},{res})=>{
        try {
            const collection = db.collection('users')
            const existingUser = await collection.findOne({email});
            if(existingUser){
                return {message:'User already exist',success:false}
            }

            const hashPass = await bcrypt.hash(password,10);

            const newUser = await collection.insertOne({
                name,username,email,password:hashPass
            })

            if(!newUser.acknowledged){
                return {message:'Something went wrong',success:false}
            }

            const token = jwt.sign({
                id:newUser.insertedId,email,username,name
            },
            process.env.JWT_SECRET!,)

            res.cookie('token',token,{
                httpOnly:true,
                maxAge:10*24*60*60*1000
            })

            return {success:true,message:'User created successfuly!',user:{name,email,username,id:newUser.insertedId.toString()}}

            
        } catch (error:any) {
            return {message:error.message,success:false}
        }
    },

    loginUser:async (_,{email,password},{res})=>{
        try {
            const collection = db.collection('users');
            const user= await collection.findOne({email});

            // console.log(84,user)
            
            if(!user){
                return {message:'User not found',success:false}
            }

            const validPass = await bcrypt.compare(password,user.password);

            if(!validPass){
                return {message:'Invalid Credentials',success:false}
            }

            const token = jwt.sign({email,name:user.name,username:user.username,id:user.id},process.env.JWT_SECRET!,)

            res.cookie('token',token,{
                httpOnly:true,
                maxAge:10*24*60*60*1000
            })

            // console.log(token,user)

            return {message:'User Logedin successfuly',success:true,user:{name:user.name,username:user.username,email:user.email,id:user._id.toString()}}
        } catch (error:any) {
            return {message:error.message,success:false}
        }
    },

    updateUser:async(_,{id,email,name,username})=>{
        const collection = db.collection('users');
        const updatedUser = await collection.updateOne({_id:new ObjectId(id)},{$set:{name,username,email}})

        if (updatedUser.acknowledged) {
            return await collection.findOne<User>({_id:new ObjectId(id)});
        }
        return null;
    },

    logoutUser:async(_parent,_,{res})=>{
        try {
            res.cookie('token','',{
                maxAge:0
            })
            return true
        } catch (error) {
            return false
        }
    },

    deleteUser:async (_,{id})=>{
        const collection = db.collection('users');
        const userDeleted = await collection.deleteOne({_id:new ObjectId(id)});
        return userDeleted.acknowledged;
    }
}