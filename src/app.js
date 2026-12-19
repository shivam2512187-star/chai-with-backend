import express from "express"

import cors from 'cors'
import cookieparser from 'cookie-parser'// mai apne server se user ki cookie access kr paau and uski cookies set kr paau 
const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
app.use( express.urlencoded({extended:true, limit:"16kb"}))

app.use(express.static("public"))// kai baar pdf file folder aaai mai apne server me hi store krna chahtaa hoon and ek public assets bna dete hai 
app.use(cookieparser())
export {app}