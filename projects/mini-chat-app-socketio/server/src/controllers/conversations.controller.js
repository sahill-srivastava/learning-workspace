import { users } from "./users.controller.js";
import { io } from "../server.js";

export let conversations = [];

export const conversationController = (socket) => {

    socket.on("join-conversation", (convBody) => {
        const existingConversation = conversations.find(
            (conversation) => {

                return (
                    conversation.type === "private" &&
                    conversation.participants.includes(convBody.participants[0]) &&
                    conversation.participants.includes(convBody.participants[1]) &&
                    conversation.participants.length === 2
                );

            }
        );

        if (existingConversation) {
            socket.emit("conversation-loaded", existingConversation);
            return
        };

        const conversationBody = {
            ...convBody,
            id: Date.now()
        }

        conversations.push(conversationBody)

        socket.emit("conversation-loaded", conversationBody);
        const guestUser = users.find(user => user.username === convBody.participants[1])
        io.to(guestUser.socketId).emit("conversation-loaded", conversationBody)
    })


}