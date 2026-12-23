import dns from "node:dns/promises";
import dotenv from 'dotenv';
import { DB_NAME } from './constants.js';
import mongoose from 'mongoose';
import connectDB from './db/index.js';
import { app } from "./app.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config({
    path: './.env'
})

connectDB()
.then(() => {
    app.on('errror', (err) => {
        console.log("ERRR : ", err)
        throw err
    })
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server running at port : ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log(`Server Connection Failed !!!!`, err)
})