import { messageController } from "./message.controller.js";

export const connectionController = (socket) => {

    console.log("Client connected: ", socket.id);

    messageController(socket)

    socket.on("disconnect", (reason) => {
        console.log("Client disconnected:", reason);
    });
}