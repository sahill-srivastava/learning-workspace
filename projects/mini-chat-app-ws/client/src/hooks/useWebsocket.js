export const connectServer = () => {
    return new WebSocket("ws://localhost:3000");
}