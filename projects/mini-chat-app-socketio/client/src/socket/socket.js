import { io } from "socket.io-client";

export const connectServer = () => {
    return io(import.meta.env.VITE_SERVER_URL)
}