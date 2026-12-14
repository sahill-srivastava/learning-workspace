import { WebSocketServer } from "ws"

export const createWebSocketServer = (server) => {
    return new WebSocketServer( { server });
}