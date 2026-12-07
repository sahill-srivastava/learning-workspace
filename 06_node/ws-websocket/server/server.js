import express from "express"
import { WebSocketServer } from "ws"
import http from "http";

const app = express();
const PORT = 3000;

const server = http.createServer(app)
const wss = new WebSocketServer({ server })


wss.on("connection", (socket) => {

    console.log("Client connected");


    socket.on("message", (message) => {
        console.log("Received :", message.toString());


        socket.send("hello from the server");
    })
})


server.listen(PORT, () => {
    console.log("server is listening");
})