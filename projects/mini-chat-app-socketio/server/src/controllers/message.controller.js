import { conversations } from "./conversations.controller.js";
import { users } from "./users.controller.js";
import { io } from "../server.js";

export let messages = [];

export const messageController = (socket) => {

    socket.on("send-private-message", (msgBody) => {
        const { from, to } = msgBody;

        const conversation = conversations.find(conv => {
            return (
                conv.participants.includes(from) &&
                conv.participants.includes(to)
            )
        })

        if (!conversation) return;
        const conversationId = conversation.id;

        //messages
        const mergeMessages = { ...msgBody, conversationId }
        messages.push(mergeMessages);
        const existingUser = users.find(user => user.username === msgBody.to)
        socket.emit("new-message", mergeMessages);
        io.to(existingUser.socketId).emit("new-message", mergeMessages)

    })

}