// require('dotenv').config({path: './env'})
/*
//Database connection 1st approach
import mongoose from "mongoose";
import { DB_NAME } from "./constants";
import express from "express";
const app = express()

( async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/$
        {DB_NAME}`)
        app.on("error", (error) => {
            console.log("Error:",error)
            throw error
        })

        app.listen(process.env.PORT,() => {
            console.log(`App is listening onm port ${process.env.PORT}`)
        })

    } catch (error){
        console.log("Error: ", error)
        throw error
    }
})()
*/
import dotenv from "dotenv";

import mongoose from "mongoose";
import connectDB from "./db/index.js";
import express from "express";
import {app} from "./app.js";
// const app = express()

dotenv.config({
    path: './.env'
})
connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port : ${process.env.PORT}`);
    })
})
.catch((error) => {
    console.log("MONGO DB connection failed !!! ", error)
})
//App has been almost completed