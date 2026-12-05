import WebSocket from "ws";

// Connect to WebSocket server
const ws = new WebSocket("ws://localhost:3000");

// Connection established
ws.on("open", () => {
    console.log("Connected to server!");

    // Send message
    ws.send("Hello from client!");
});

// Receive message
ws.on("message", (data) => {
    console.log("Server:", data.toString());
});

// Connection closed
ws.on("close", () => {
    console.log("Disconnected from server!");
});

// Error handling
ws.on("error", (error) => {
    console.log("Error:", error.message);
});