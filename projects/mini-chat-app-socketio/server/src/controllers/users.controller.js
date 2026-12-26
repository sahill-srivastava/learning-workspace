import { io } from "../server.js";

let users = [];

let conversations = [];

let messages = [];

export const usersController = (socket) => {

    socket.on("join-user", (registeredUser) => {
        // console.log("registeredUser: ", registeredUser)

        const existingUser = users.some(user => user.username === registeredUser)

        if (existingUser) return;

        const userBody = {
            id: Date.now(),
            username: registeredUser,
            socketId: socket.id
        }

        users.push(userBody)
        // console.log("users: ", users)

        io.emit("active-users", users)


    })

    socket.on("join-conversation", (convBody) => {

        // console.log("convBody: ", convBody)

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

        // console.log("existingConversation: ", existingConversation)


        if (existingConversation) return;

        const conversationBody = {
            ...convBody,
            id: Date.now()
        }

        conversations.push(conversationBody)

        console.log("conversations: ", conversations)

        socket.emit("conversation-loaded", conversationBody);
        const guestUser = users.find(user => user.username === convBody.participants[1])
        io.to(guestUser.socketId).emit("conversation-loaded", conversationBody)


    })

    socket.on("send-private-message", (msgBody) => {

        // console.log("msgBody: ", msgBody)
        // console.log("conversations: ", conversations)

        const { from, to } = msgBody;

        const conversation = conversations.find(conv => {
            return (
                conv.participants.includes(from) &&
                conv.participants.includes(to)
            )
        })

        //  console.log("conversation: ", conversation)
        if (!conversation) return;
        const conversationId = conversation.id;

        //messages
        messages = { ...msgBody, conversationId }
        console.log("messages:", messages)
        const existingUser = users.find(user => user.username === msgBody.to)
        socket.emit("new-message", messages);
        io.to(existingUser.socketId).emit("new-message", messages)

    })

    socket.on("disconnect", (reason) => {
        // console.log("this run:", users);
        const updatedUsers = users.filter(user => user.socketId !== socket.id)
        // console.log("this run2:", updatedUsers);
        users = [...updatedUsers]

        io.emit("active-users", users)
    });



}