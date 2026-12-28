import { io } from "../server.js";

export let users = [];

export const usersController = (socket) => {

    socket.on("join-user", (registeredUser) => {

        const existingUser = users.some(user => user.username === registeredUser)

        if (existingUser) return;

        const userBody = {
            id: Date.now(),
            username: registeredUser,
            socketId: socket.id
        }

        users.push(userBody)

        io.emit("active-users", users)


    })

}