# Socket.IO Playground
## Product Requirements Document (PRD) & Implementation Guide

**Version:** 2.0  
**Project Type:** Learning Project  
**Application Type:** Mini Real-Time Group Chat  
**Frontend:** React.js  
**Backend:** Node.js + Express.js  
**Real-Time Communication:** Socket.IO

---

# 1. Project Overview

## 1.1 Introduction

Socket.IO Playground is a mini real-time group chat application developed to understand and practically implement the fundamental concepts of the Socket.IO library.

The application will allow multiple users to connect, exchange messages, and communicate through different chat rooms.

The primary purpose is not to build a production-level messaging platform but to learn Socket.IO through a practical application.

Instead of implementing Socket.IO concepts independently, each concept will be introduced through an actual application feature.

## 1.2 Project Objectives

1. Understand Socket.IO client-server architecture.
2. Establish real-time bidirectional communication.
3. Understand event-based communication.
4. Implement message sending and receiving.
5. Understand broadcasting.
6. Implement room-based communication.
7. Understand acknowledgements.
8. Handle connection and disconnection events.
9. Understand automatic reconnection.
10. Explore Socket.IO middleware.
11. Understand namespaces.
12. Learn how multiple clients communicate through one Socket.IO server.

## 1.3 Project Philosophy

- Build a working mini application.
- Learn one Socket.IO concept at a time.
- Keep the application architecture simple.
- Avoid unnecessary dependencies.
- Avoid database integration initially.
- Focus on understanding the behaviour of Socket.IO events.
- Test communication using multiple browser tabs.
- Document important concepts and observations.

---

# 2. Technology Stack

## Frontend

- React.js
- JavaScript
- Tailwind CSS
- Socket.IO Client

## Backend

- Node.js
- Express.js
- Socket.IO

## Development Tools

- VS Code
- Browser Developer Tools
- Git and GitHub
- npm

## Dependencies

### Backend

- express
- socket.io
- cors
- dotenv
- nodemon

### Frontend

- react
- react-dom
- socket.io-client
- vite
- tailwindcss

---

# 3. Project Scope

## 3.1 Features Included

| Feature | Priority |
|---|---|
| Username entry | High |
| Socket connection | High |
| Connection status | High |
| Real-time messaging | High |
| Message broadcasting | High |
| Multiple chat rooms | High |
| Join and leave rooms | High |
| Message acknowledgements | High |
| Disconnection handling | High |
| Automatic reconnection | High |
| Basic error handling | High |
| Socket middleware experiment | Medium |
| Namespaces experiment | Low |

## 3.2 Features Excluded

The following features are outside the scope of this learning project:

- User registration and login.
- JWT authentication.
- MongoDB integration.
- Persistent message history.
- One-to-one private messaging.
- File and image sharing.
- Message editing and deletion.
- Read receipts.
- Push notifications.
- Redis integration.
- Production-level deployment and scaling.

Messages and user information will be maintained in server memory for the duration of the server process.

This means that restarting the server will clear the chat data.

---

# 4. Application Flow

## 4.1 User Entry Flow

1. User opens the application.
2. Application displays a username input.
3. User enters a display name.
4. User connects to the Socket.IO server.
5. Server receives the connection.
6. Server identifies the client through its socket connection.
7. User enters the chat interface.

For this learning project, the username is only a display identity. It is not a secure authentication mechanism.

## 4.2 Connection Flow

1. React initializes the Socket.IO client.
2. Client establishes a connection with the server.
3. Server receives the connection event.
4. Server generates or receives a socket ID.
5. Connection status is updated on the frontend.
6. User can now participate in chat communication.

## 4.3 Messaging Flow

1. User enters a message.
2. User clicks Send.
3. Client emits a `send_message` event.
4. Server receives the event.
5. Server processes the message.
6. Server broadcasts the message to connected clients.
7. Clients receive the `new_message` event.
8. Frontend updates the message list.

## 4.4 Broadcasting Flow

1. Multiple clients connect to the server.
2. One client sends a message.
3. Server receives the message.
4. Server broadcasts it using `io.emit()`.
5. All connected clients receive the message.

Experiment with excluding the sender using `socket.broadcast.emit()`.

## 4.5 Room Communication Flow

1. User selects a room.
2. Client emits a `join_room` event.
3. Server receives the requested room ID.
4. Server joins the socket to that room.
5. Server confirms room membership.
6. User sends a room message.
7. Server broadcasts the message to the selected room.
8. Only members of that room receive the message.

## 4.6 Disconnection Flow

1. User closes the browser or disconnects manually.
2. Socket.IO detects the disconnection.
3. Server executes the `disconnect` listener.
4. Server logs the disconnected socket ID.
5. Remaining clients can be notified of the user's departure.

## 4.7 Reconnection Flow

1. Client loses its connection.
2. Frontend displays disconnected status.
3. Socket.IO attempts to reconnect automatically.
4. Server accepts the new connection.
5. Frontend updates connection status.
6. User can resume communication.

Note that a reconnection generally creates a new socket ID. The application should rejoin the previously selected room after reconnecting.

---

# 5. Application UI Requirements

The application should have one primary chat interface rather than separate experiment dashboards.

## 5.1 Username Entry

Display:

- Application name.
- Username input.
- Connect button.
- Basic validation.

## 5.2 Chat Interface

The main interface should contain three sections.

### A. Sidebar

- Application name.
- Current username.
- Available chat rooms.
- Connection status.
- Disconnect button.

### B. Chat Header

- Selected room name.
- Room information.
- Number of connected participants, if implemented.

### C. Chat Window

- Message list.
- Sender name.
- Message content.
- Message timestamp.
- Message input.
- Send button.

## 5.3 Connection Status

Display the current connection state:

- Connecting.
- Connected.
- Disconnected.
- Reconnecting.

---

# 6. Socket.IO Event Architecture

Use consistent event names throughout the application.

## 6.1 Client-to-Server Events

| Event | Purpose |
|---|---|
| `join_chat` | Register the user's display identity |
| `send_message` | Send a message |
| `join_room` | Join a chat room |
| `leave_room` | Leave a chat room |
| `disconnect` | Automatically handled by Socket.IO |

## 6.2 Server-to-Client Events

| Event | Purpose |
|---|---|
| `new_message` | Receive a message |
| `user_joined` | Notify users about a new participant |
| `user_left` | Notify users about a departing participant |
| `room_joined` | Confirm successful room membership |
| `room_left` | Confirm successful room departure |
| `error` | Notify clients about application errors |

## 6.3 Acknowledgement-Based Communication

Use acknowledgements for selected operations, especially sending messages and joining rooms.

Example conceptual event:

```js
socket.emit("send_message", payload, (response) => {
    console.log(response);
});
```

The server should invoke the acknowledgement callback after processing the operation.

The acknowledgement response should communicate success or failure.

---

# 7. Recommended Project Structure

Keep the project structure minimal and modular.

## 7.1 Backend

```text
server/
│
├── src/
│   │
│   ├── config/
│   │   └── socket.js
│   │
│   ├── controllers/
│   │   ├── connection.controller.js
│   │   ├── message.controller.js
│   │   └── room.controller.js
│   │
│   ├── middleware/
│   │   └── socket.middleware.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
└── package.json
```

### Folder Responsibilities

**config/socket.js**

- Initialize the Socket.IO server.
- Configure Socket.IO options.
- Return the Socket.IO instance.

**controllers/connection.controller.js**

- Handle new client connections.
- Register message and room controllers.
- Handle disconnections.
- Track basic connection information.

**controllers/message.controller.js**

- Register message events.
- Receive messages.
- Process message payloads.
- Broadcast messages.
- Implement message acknowledgements.

**controllers/room.controller.js**

- Register room events.
- Join rooms.
- Leave rooms.
- Broadcast room-specific messages when appropriate.

**middleware/socket.middleware.js**

- Explore Socket.IO middleware.
- Validate connection handshake information.
- Experiment with accepting and rejecting connections.

**app.js**

- Initialize Express.
- Configure basic middleware.

**server.js**

- Create the HTTP server.
- Initialize Socket.IO.
- Register the connection controller.
- Start the server.

## 7.2 Frontend

```text
client/
│
├── src/
│   │
│   ├── components/
│   │   ├── ConnectionStatus.jsx
│   │   ├── ChatSidebar.jsx
│   │   ├── ChatHeader.jsx
│   │   ├── MessageInput.jsx
│   │   └── MessageList.jsx
│   │
│   ├── pages/
│   │   ├── Username.jsx
│   │   └── Chat.jsx
│   │
│   ├── socket/
│   │   └── socket.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
└── package.json
```

### Frontend Responsibilities

**components/**

Contains reusable UI elements for the chat application.

**pages/Username.jsx**

Handles username entry before entering the chat.

**pages/Chat.jsx**

Contains the main chat interface and selected room.

**socket/socket.js**

Creates and exports the shared Socket.IO client instance.

**App.jsx**

Manages the application layout and navigation between username entry and chat.

**main.jsx**

Initializes the React application.

Important: Use a single shared Socket.IO client instance rather than creating independent connections inside individual components.

---

# 8. Implementation Roadmap

The application should be implemented incrementally.

Each phase introduces a new Socket.IO concept and builds upon the previous phase.

## Phase 1 — Initial Setup and Connection

### Objective

Understand how Socket.IO establishes a client-server connection.

### Implementation Tasks

1. Initialize the React frontend.
2. Initialize the Node.js backend.
3. Install Express and Socket.IO.
4. Install Socket.IO Client.
5. Create the Express application.
6. Create the HTTP server.
7. Attach Socket.IO to the HTTP server.
8. Initialize the Socket.IO client.
9. Establish the connection.
10. Listen for the connection event.
11. Listen for the disconnection event.

### Socket.IO Concepts

- `Server`
- `io`
- `socket`
- `io.on("connection")`
- `socket.id`
- `disconnect`
- `disconnecting`
- `socket.disconnect()`

### Expected Result

React successfully connects to the Socket.IO server, and connection/disconnection information is visible.

---

## Phase 2 — Basic Real-Time Messaging

### Objective

Understand event-based communication.

### Implementation Tasks

1. Create the username entry interface.
2. Create the chat interface.
3. Implement message input.
4. Implement the Send button.
5. Emit a message event from the client.
6. Listen for the event on the server.
7. Process the received payload.
8. Send a response to the client.
9. Display received messages.

### Socket.IO Concepts

- `socket.emit()`
- `socket.on()`
- Custom events.
- Event payloads.
- Event listeners.
- Bidirectional communication.

### Expected Result

Two connected browser clients can exchange messages through the Socket.IO server.

---

## Phase 3 — Broadcasting

### Objective

Understand how multiple clients communicate through broadcasting.

### Implementation Tasks

1. Open multiple browser tabs.
2. Connect all clients to the same server.
3. Send a message from one client.
4. Broadcast the message to all clients.
5. Experiment with excluding the sender.
6. Compare different broadcasting methods.

### Socket.IO Concepts

- `io.emit()`
- `socket.emit()`
- `socket.broadcast.emit()`
- Broadcasting to all clients.

### Expected Result

All intended connected clients receive broadcast messages.

---

## Phase 4 — Room Management

### Objective

Understand room-based communication.

### Implementation Tasks

1. Create multiple room identifiers.
2. Display available rooms in the sidebar.
3. Allow users to select rooms.
4. Implement joining a room.
5. Implement leaving a room.
6. Broadcast messages to a selected room.
7. Test communication between different rooms.

### Socket.IO Concepts

- `socket.join()`
- `socket.leave()`
- `io.to()`
- `socket.to()`
- `socket.rooms`

### Expected Result

Users can communicate in separate rooms without receiving messages from unrelated rooms.

---

## Phase 5 — Acknowledgements

### Objective

Understand how Socket.IO confirms that an event has been processed.

### Implementation Tasks

1. Add acknowledgement callbacks to message events.
2. Process messages on the server.
3. Return success responses.
4. Return failure responses.
5. Display message operation status.
6. Experiment with acknowledgement timeouts.

### Socket.IO Concepts

- Callback acknowledgements.
- Acknowledgement payloads.
- `socket.timeout()`.
- Event confirmation.

### Expected Result

The sender receives confirmation of successful or failed message processing.

---

## Phase 6 — Connection Management and Reconnection

### Objective

Understand how Socket.IO manages connection lifecycle.

### Implementation Tasks

1. Display the connection status.
2. Handle manual disconnection.
3. Handle unexpected disconnection.
4. Experiment with automatic reconnection.
5. Stop and restart the backend.
6. Observe reconnection behaviour.
7. Rejoin the previously selected room after reconnecting.

### Socket.IO Concepts

- `connect`
- `disconnect`
- `disconnecting`
- `socket.connected`
- Reconnection attempts.
- Reconnection delay.
- Connection recovery.

### Expected Result

The application correctly displays connection status and can reconnect after interruptions.

---

## Phase 7 — Middleware

### Objective

Understand Socket.IO middleware.

### Implementation Tasks

1. Create Socket.IO middleware.
2. Pass username or custom metadata during the handshake.
3. Access handshake information on the server.
4. Validate the information.
5. Allow valid connections.
6. Reject invalid connections.
7. Handle connection errors.

### Socket.IO Concepts

- `io.use()`
- `socket.handshake`
- `socket.handshake.auth`
- `next()`
- Middleware errors.

### Expected Result

The server can validate connection information before accepting a client.

Note: This is an educational validation exercise, not secure user authentication.

---

## Phase 8 — Advanced Exploration

After completing the main chat application, experiment with:

### Namespaces

- Create a custom namespace.
- Connect clients to different namespaces.
- Register namespace-specific events.
- Understand namespace isolation.

### Volatile Events

- Implement volatile event emission.
- Compare regular and volatile events.
- Understand when delivery of every event is unnecessary.

These are learning exercises and do not need to become permanent features in the mini chat interface.

### Expected Result

Understand additional Socket.IO functionality beyond the core chat implementation.

---

# 9. Testing Strategy

Use multiple browser tabs with different usernames.

| Test Case | Expected Result |
|---|---|
| Connect a client | Server detects connection |
| Enter username | Display identity is associated with socket |
| Send message | Server receives message |
| Broadcast message | Intended clients receive it |
| Join a room | Client joins selected room |
| Send room message | Only room members receive it |
| Leave room | Client leaves the selected room |
| Send message with acknowledgement | Sender receives confirmation |
| Disconnect client | Server detects disconnection |
| Reconnect client | Client establishes a new connection |
| Rejoin room | Client can resume room communication |
| Invalid middleware information | Connection is rejected |

---

# 10. Project Completion Criteria

The mini chat application will be considered complete when:

- Multiple clients can connect.
- Users can enter display names.
- Clients can exchange messages in real time.
- Broadcasting works correctly.
- Room-based messaging works.
- Users can join and leave rooms.
- Acknowledgements work.
- Connection and disconnection are handled.
- Automatic reconnection is tested.
- Middleware is understood and implemented.
- Important Socket.IO concepts are documented.

---

# 11. Learning Documentation

Maintain a README.md file to record your learning.

For each major concept, document:

**Concept:** What Socket.IO functionality did you learn?

**Purpose:** Why does this functionality exist?

**Implementation:** How did you implement it?

**Observation:** What happened during testing?

**Comparison:** How is this different from native WebSocket (`ws`)?

**Conclusion:** What did you understand?

---

# 12. Future Project — Portfolio Chat Application

After completing Socket.IO Playground, build a separate portfolio-worthy real-time messaging application.

The future project can introduce:

- User registration and authentication.
- One-to-one messaging.
- Advanced group management.
- MongoDB message persistence.
- Online/offline presence.
- Typing indicators.
- Message delivery and read receipts.
- Image and file sharing.
- Redis adapter and scaling.
- Production deployment.

The current learning project should remain intentionally lightweight.

---

# Final Goal

Build a functional mini group chat application while learning Socket.IO fundamentals through practical implementation.

By the end of this project, you should be comfortable establishing socket connections, managing events, broadcasting messages, working with rooms, handling acknowledgements, and managing connection lifecycle.

The ultimate outcome is to gain enough practical understanding to independently build a more complete real-time chat application for your development portfolio.