export const initializeChat = (wss) => {

    wss.on("connection", (socket) => {

        console.log("Client connected");

        socket.on("message", (data) => {

            const message = JSON.parse(data.toString())
            // console.log("message :", message)
            socket.username = message.username;


            //send user notification
            if (message.type === "register") {
                // console.log(`${message.username} joined`)

                wss.clients.forEach(client => {
                    if (client !== socket && client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify({
                            type: "notification",
                            message: `${socket.username} joined`
                        }))
                    }
                })
            }

            //send text message
            if (message.type === "chat") {

                wss.clients.forEach(client => {
                    if (client !== socket && client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify(message))
                    }
                })
            }



        });

        socket.on("close", () => {
            console.log("Client disconnected");
        });

        socket.on("error", (error) => {
            console.log("Socket error:", error.message);
        });

    });


}