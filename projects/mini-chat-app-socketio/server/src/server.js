import { app } from "./app.js";
import { createServer } from "node:http";
import { createSocketServer } from "./config/socket.js";

const server = createServer(app);

export const io = createSocketServer(server);

server.listen(process.env.PORT_NO, () => {
    console.log("server is listening")
});


