import express from "express";
import { createServer } from "node:http";

import mongoose from "mongoose";

import "dotenv/config";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";
import {addToHistory} from "./controllers/user.controller.js"

import cors from "cors";


const app = express();

//So as to connect socket's server and express instance
//Creates an HTTP server using the Express app.
const server  = createServer(app);
//Creates a Socket.IO server & attaches it to HTTP server for real-time communication.
const io = connectToSocket(server);


app.set("port",(process.env.PORT || 8000));
app.use(cors()); //Express middlewares
app.use(express.json({ limit :"40kb" })); //Express middlewares
app.use(express.urlencoded({ limit:"40kb", extended : true })); //Express middlewares

app.use("/api/v1/users", userRoutes);//v1 is for to track version of api

const start = async () =>{
    const connectionDB = await mongoose.connect(process.env.ATLAS_DB_URL);//attempts to connect to MongoDB(returns a obj.).
    console.log(`MongoDB connected: ${connectionDB.connection.host}`);//extracts the MongoDB server address.

    server.listen(app.get("port"), () =>{
        console.log("listening on port 8000");
    });
}
start();