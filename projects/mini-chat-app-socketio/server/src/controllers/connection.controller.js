import { messageController } from "./message.controller.js";
import { usersController } from "./users.controller.js";

export const connectionController = (socket) => {

    console.log("Client connected: ", socket.id);

    usersController(socket)

    messageController(socket)

    socket.on("disconnect", (reason) => {
        console.log("Client disconnected:", reason);
    });
}