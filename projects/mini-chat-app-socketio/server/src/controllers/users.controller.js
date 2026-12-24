import { io } from "../server.js";

let users = [];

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

    socket.on("disconnect", (reason) => {
        // console.log("this run:", users);
        const updatedUsers = users.filter(user => user.socketId !== socket.id)
        // console.log("this run2:", updatedUsers);
        users = [...updatedUsers]

        io.emit("active-users", users)
    });



}