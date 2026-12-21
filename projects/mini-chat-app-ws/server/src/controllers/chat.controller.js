export const initializeChat = (wss) => {

    wss.on("connection", (socket) => {

        console.log("Client connected");

        socket.on("message", (data) => {

            const message = JSON.parse(data.toString())

            if (message.type === "register") {
                console.log(`${message.username} joined`)
                socket.username = message.username;

                wss.clients.forEach(client => {
                    if(client !== socket && client.readyState === WebSocket.OPEN){
                        client.send(JSON.stringify({
                            type: "notification",
                            message: `${socket.username} joined`
                        }))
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