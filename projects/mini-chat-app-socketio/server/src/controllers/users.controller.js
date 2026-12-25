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

    socket.on("send-private-message", (msgBody) => {

        console.log("users: ", users)
        console.log("msgBody: ", msgBody)
        //convos
        const {from, to} = msgBody;
        
        const conversationBody = {
            id: Date.now(),
            type: "private",
            participants: [from, to]
        }

        conversations.push(conversationBody);

        //messages
        const conversationId = conversationBody.id;
        messages = {...msgBody, conversationId}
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