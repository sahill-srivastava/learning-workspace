import { Server } from "socket.io";

export const createSocketServer = (server) => {
    return new Server(server, {
        cors: {
            origin: "http://localhost:5173"
        }
    });
}