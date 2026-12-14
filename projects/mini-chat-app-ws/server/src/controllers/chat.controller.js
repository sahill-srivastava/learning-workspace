export const initializeChat = (wss) => {

    wss.on("connection", (socket) => {

        console.log("Client connected");

        socket.on("message", (message) => {

            console.log("Received:", message.toString());

            socket.send("Hello from the server");

        });

        socket.on("close", () => {
            console.log("Client disconnected");
        });

        socket.on("error", (error) => {
            console.log("Socket error:", error.message);
        });

    });

    
}