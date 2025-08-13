import { MongoClient } from "mongodb"
import dotenv from 'dotenv'

dotenv.config({
    path:['.env']
})

const client = new MongoClient(process.env.DB_URL!)

const db = client.db('graphql-practice')



export default db