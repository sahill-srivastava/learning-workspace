import express from "express";
import http from "node:http";
import { initializeChat } from "./controllers/chat.controller.js";
import { createWebSocketServer } from "./config/websocket.js";

const app = express();

const PORT = 3000;


const server = http.createServer(app);
//creating websocket server instance
const wss = createWebSocketServer(server)

//initialise chat
initializeChat(wss)


// Express route
app.get("/", (req, res) => {
    res.send("Chat server is running!");
});

server.listen(PORT, () => {
    console.log("server is listening")
})

