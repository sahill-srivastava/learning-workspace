# Mini Project: Real-time Chat Application

**Project Type:** Educational MVP  
**Backend:** Node.js  
**Real-time Communication:** WebSocket (`ws`)  
**Frontend:** React + Vite

---

## 1. Project Overview

We will build a basic real-time chat application using Node.js and the native WebSocket protocol through the `ws` library.

The primary objective is to understand how WebSocket communication works in a practical backend project, including establishing connections, identifying clients, exchanging messages, and managing connection lifecycles.

This is a learning-focused project, not an advanced WhatsApp-like application or a portfolio-level chat platform.

We will use the existing React chat interface and focus on implementing its functionality.

## 2. Project Scope

### Features included

| Feature | Description |
|---|---|
| Multiple connections | Allow multiple clients to connect simultaneously. |
| Join Chat | Provide a username input before entering the chat window. |
| User identification | Identify connected clients using their usernames. |
| Connection management | Maintain active client connections on the server. |
| Online users | Display currently connected users. |
| One-to-one messaging | Allow a user to select another connected user and send messages privately. |
| Real-time communication | Deliver messages instantly through WebSocket connections. |
| Connection status | Display whether the client is connected or disconnected. |
| Join and leave handling | Handle user connection and disconnection events. |
| Basic validation | Prevent empty usernames, duplicate active usernames, and invalid messages. |

### Features excluded from this MVP

- User authentication and authorization.
- JWT or session management.
- MongoDB or any other database.
- Persistent message storage.
- Chat history.
- Group messaging.
- Chat rooms.
- Typing indicators.
- Read receipts and delivery receipts.
- File and image sharing.
- Advanced user management.

**Important:** User information and active connections will be maintained temporarily in server memory. Restarting the server will clear this information.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | HTTP server and API handling |
| `ws` | WebSocket server implementation |
| React | Frontend interface |
| Vite | Frontend development environment |
| JavaScript | Application logic |
| CSS | Existing interface styling |

### Communication architecture

- Express handles regular HTTP requests.
- The WebSocket server handles real-time communication.
- Both Express and WebSocket share the same HTTP server and port.
- `wss` manages all connected clients.
- Each connected client has an individual `ws` connection.
- The React frontend uses the browser's native `WebSocket` API.

## 4. Project Architecture

The project will have two independent applications:

1. **Client:** React frontend.
2. **Server:** Node.js backend.

```text
realtime-chat/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── websocket.js
│   │   │
│   │   ├── controllers/
│   │   │   └── chat.controller.js
│   │   │
│   │   ├── services/
│   │   │   └── chat.service.js
│   │   │
│   │   └── server.js
│   │
│   ├── package.json
│   └── .gitignore
│
└── .gitignore
```

### Backend file responsibilities

| File | Responsibility |
|---|---|
| `server.js` | Initialize Express and HTTP server and start listening. |
| `websocket.js` | Create and configure the WebSocket server. |
| `chat.controller.js` | Handle WebSocket events and incoming messages. |
| `chat.service.js` | Manage connected users and message delivery logic. |

### Frontend responsibilities

| Component / File | Responsibility |
|---|---|
| `JoinPage.jsx` | Collect username and initiate joining. |
| `ChatPage.jsx` | Display the chat interface. |
| `useWebSocket.js` | Manage WebSocket connection and communication lifecycle. |
| Existing chat components | Display users, messages, connection status, and message input. |
| `App.jsx` | Manage the application page flow. |

The frontend structure can be adjusted to match the components already present in the project. We will not unnecessarily recreate or redesign the existing UI.

## 5. Application Workflow

### Step 1: Join Chat

The application initially displays a username input.

Example:

- Client A enters `Sahil`.
- Client B opens another browser tab and enters `Rahul`.

### Step 2: Establish WebSocket Connection

After submitting the username:

1. React establishes a WebSocket connection with the backend.
2. The server receives the connection.
3. The client sends a username registration message.
4. The server validates the username.
5. The server registers the client in its in-memory user collection.
6. The server sends a registration confirmation.

After successful registration, the user enters the chat window.

### Step 3: Online User Management

The server maintains a temporary collection of connected users and their respective WebSocket connections.

The frontend receives the current online-user list and displays available users.

### Step 4: One-to-One Messaging

A user selects another connected user and sends a message.

Example:

```text
Sahil → Rahul

Hello Rahul!

Rahul → Sahil

Hi Sahil!
```

The server identifies the recipient and forwards the message through the recipient's WebSocket connection.

Messages should not be broadcast to unrelated connected clients.

### Step 5: Disconnection

When a user disconnects:

1. The server detects the `close` event.
2. The disconnected user is removed from the in-memory collection.
3. The online-user list is updated for remaining clients.

## 6. Development Roadmap

We will develop the application incrementally.

| Phase | Task | Status |
|---|---|---|
| 01 | Project setup and Express server | Initial setup |
| 02 | WebSocket server configuration | Next |
| 03 | Establish multiple client connections | Pending |
| 04 | Username registration and validation | Pending |
| 05 | Online-user management | Pending |
| 06 | One-to-one messaging | Pending |
| 07 | React and WebSocket integration | Pending |
| 08 | Connection handling and error handling | Pending |
| 09 | Testing with multiple browser tabs | Pending |

## 7. Testing Strategy

We will test the application using multiple browser tabs.

| Test | Expected Result |
|---|---|
| Open Client A | WebSocket connection established. |
| Join as Sahil | Server registers Sahil. |
| Open Client B | A second WebSocket connection established. |
| Join as Rahul | Server registers Rahul. |
| View online users | Both users are visible. |
| Sahil sends Rahul a message | Rahul receives the message. |
| Rahul replies | Sahil receives the message. |
| Close Rahul's tab | Rahul is removed from the online-user list. |
| Try a duplicate username | Server rejects the duplicate registration. |

## 8. Learning Objectives

By completing this project, we should understand:

- How the HTTP server and WebSocket server work together.
- How the WebSocket handshake establishes a connection.
- The difference between `WebSocketServer` (`wss`) and an individual WebSocket connection (`ws`).
- WebSocket events, methods, and properties.
- How clients exchange messages with a server.
- How to identify and manage multiple connected clients.
- How to implement basic private message delivery.
- How to handle connection and disconnection events.
- How React communicates with a Node.js WebSocket backend.

## 9. Development Guidelines

1. Implement one feature at a time.
2. Understand the responsibility of each file before writing its logic.
3. Avoid unnecessary abstractions and complex architecture.
4. Keep the implementation focused on native WebSocket functionality.
5. Test each backend feature before integrating it with React.
6. Preserve the existing frontend UI and styling.
7. Do not introduce Socket.IO into this project.

## 10. Future Direction

After completing this educational MVP, we can build a separate, more advanced portfolio-level chat application using Socket.IO.

That future project can introduce additional features such as authentication, persistent messaging, chat rooms, typing indicators, and other production-oriented functionality.

**Current project objective:** Build a functional one-to-one real-time chat application while developing a practical understanding of native WebSocket communication with Node.js and the `ws` library.