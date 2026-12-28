import { conversationController } from "./conversations.controller.js";
import { messageController } from "./message.controller.js";
import { users, usersController } from "./users.controller.js";

export const connectionController = (socket) => {

    console.log("Client connected: ", socket.id);

    usersController(socket)
    conversationController(socket)
    messageController(socket)

    socket.on("disconnect", (reason) => {

        //update users
        const updatedUsers = users.filter(user => user.socketId !== socket.id)
        users.splice(0, users.length, ...updatedUsers);
        socket.broadcast.emit("active-users", users)

        console.log("Client disconnected:", reason);
    });

}