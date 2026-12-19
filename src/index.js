
// require('dotenv').config({path:'./env'})
import dotenv from 'dotenv'
import mongoose from 'mongoose';
// import {DB_NAME} from "../constants.js"
 import connectDB from "./db/INDEX.js ";


dotenv.config({
    path:'./env'
})


 connectDB()
.then(()=>{

    app.listen(process.env.PORT||8000,()=>{

        console.log(`server is runnig at port:&{process.env.PORT}`);
    })
})




.catch ((err)=>{

    console.log("mongodb connection is failed",err)
})






/*
import express from 'express'
const app = express()

(async()=>{
    try{
 await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
 app.on("error",(error)=>{

    console.log("ERROR",error);
    throw error
 })


 app.listen(process.env.PORT,()=>{

    console.log(`APP IS LISTENIG ON ${process.env.PORT}`)
 })
    }
    catch{
console.error("ERROR",error)
    }


})()*/


