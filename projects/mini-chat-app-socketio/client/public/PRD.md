# Socket.IO Playground
## Product Requirements Document (PRD) & Implementation Roadmap

**Version:** 1.0  
**Project Type:** Technical Learning Project  
**Primary Technology:** Socket.IO  
**Frontend:** React.js  
**Backend:** Node.js + Express.js

---

# 1. Project Overview

## 1.1 Introduction

Socket.IO Playground is a technical learning project designed to understand and experiment with the Socket.IO library.

The project will provide a simple environment where different Socket.IO functionalities can be implemented and tested independently.

Instead of building a complete production-level chat application, the objective is to explore the library's core concepts through small practical implementations.

The playground will serve as a foundation for developing a portfolio-worthy real-time chat application in the future.

## 1.2 Project Objectives

The primary objectives are:

1. Understand Socket.IO client-server architecture.
2. Establish bidirectional communication between clients and servers.
3. Understand event-based communication.
4. Learn how to emit and listen to custom events.
5. Understand broadcasting mechanisms.
6. Experiment with Socket.IO rooms.
7. Understand namespaces.
8. Implement connection and disconnection handling.
9. Understand acknowledgements.
10. Explore Socket.IO middleware.
11. Understand automatic reconnection.
12. Learn how Socket.IO handles multiple connected clients.

## 1.3 Project Philosophy

This project should prioritize learning over application complexity.

Implementation guidelines:

- Build small experiments instead of large features.
- Keep the architecture simple.
- Avoid unnecessary database integration.
- Avoid implementing authentication initially.
- Use multiple browser tabs to test communication.
- Experiment with different event behaviours.
- Document observations and learnings.
- Move to the next concept only after understanding the current one.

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
- Postman (for HTTP testing)
- Git and GitHub
- npm

## Dependencies

### Backend

- express
- socket.io
- cors
- nodemon
- dotenv

### Frontend

- react
- react-dom
- socket.io-client
- vite
- tailwindcss

---

# 3. Project Scope

The playground will contain independent experiments covering important Socket.IO concepts.

## 3.1 Features and Experiments

| Module | Experiment | Priority |
|---|---|---|
| 01 | Basic Socket Connection | High |
| 02 | Events and Messaging | High |
| 03 | Broadcasting | High |
| 04 | Rooms | High |
| 05 | Acknowledgements | High |
| 06 | Connection Lifecycle | High |
| 07 | Automatic Reconnection | High |
| 08 | Middleware | High |
| 09 | Namespaces | Medium |
| 10 | Volatile Events | Medium |

Each experiment should have a separate implementation and a clear learning objective.

## 3.2 Out of Scope

The following are not required:

- User registration and login.
- JWT authentication.
- MongoDB integration.
- Persistent messages.
- One-to-one chat application.
- Production-level UI.
- File sharing.
- Message read receipts.
- Redis integration.
- Deployment and horizontal scaling.

These belong to the future portfolio chat application.

---

# 4. Application Architecture

The application will follow a basic client-server architecture.

## 4.1 Architecture Overview

React Client → Socket.IO Client → Socket.IO Server → Event Handler

The Socket.IO server will manage incoming connections, listen for events, process event data, and communicate with connected clients.

Multiple React clients should be able to connect to the same server.

## 4.2 Application Flow

1. Start the Node.js backend.
2. Initialize the Express application.
3. Create an HTTP server.
4. Attach Socket.IO to the HTTP server.
5. Start the React application.
6. Initialize the Socket.IO client.
7. Establish a connection with the backend.
8. Server receives the connection event.
9. Client and server exchange custom events.
10. Server handles incoming events.
11. Server sends responses or broadcasts events.
12. Clients receive the events and update their interfaces.

---

# 5. Project Structure

Keep the structure minimal.

## 5.1 Recommended Folder Structure

```text
socketio-playground/
│
├── client/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConnectionStatus.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   └── MessageList.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Connection.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── Broadcasting.jsx
│   │   │   ├── Rooms.jsx
│   │   │   └── Acknowledgements.jsx
│   │   │
│   │   ├── socket/
│   │   │   └── socket.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   └── package.json
│
├── server/
│   │
│   ├── src/
│   │   ├── config/
│   │   │   └── socket.js
│   │   │
│   │   ├── handlers/
│   │   │   ├── connection.handler.js
│   │   │   ├── message.handler.js
│   │   │   ├── room.handler.js
│   │   │   └── acknowledgement.handler.js
│   │   │
│   │   ├── middleware/
│   │   │   └── socket.middleware.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── README.md
└── .gitignore
```

## 5.2 Folder Responsibilities

### Client

**components/**

Reusable UI components for displaying connection status, messages, and inputs.

**pages/**

Separate screens or experiment interfaces for different Socket.IO concepts.

**socket/**

Contains the Socket.IO client initialization.

### Server

**config/**

Socket.IO server initialization and configuration.

**handlers/**

Separate event handlers for different experiments.

**middleware/**

Middleware implementations for exploring Socket.IO connection authentication and event handling.

**app.js**

Express application configuration.

**server.js**

HTTP server creation and application startup.

---

# 6. Implementation Requirements

## Module 01 — Basic Socket Connection

### Objective

Understand how a Socket.IO client establishes a connection with the Socket.IO server.

### Implementation

1. Install Socket.IO on the backend.
2. Install Socket.IO Client on the frontend.
3. Create an Express application.
4. Create an HTTP server.
5. Attach Socket.IO to the HTTP server.
6. Initialize the client connection.
7. Listen for the connection event.
8. Listen for the disconnect event.

### Important Concepts

- Server initialization.
- Client initialization.
- `connection`
- `disconnect`
- `socket.id`
- `io`
- `socket`

### Expected Result

The frontend should successfully connect to the backend, and the server should log the connection and disconnection of clients.

---

## Module 02 — Events and Messaging

### Objective

Understand event-based communication between clients and servers.

### Implementation

1. Create a message input.
2. Create a Send button.
3. Emit a custom event from the client.
4. Listen for that event on the server.
5. Process the received message.
6. Emit a response event from the server.
7. Listen for the response on the client.
8. Display the received message.

### Important Concepts

- `socket.emit()`
- `socket.on()`
- Custom event names.
- Event payloads.
- Event listeners.
- Bidirectional communication.

### Expected Result

A client should be able to send a message to the server and receive a response.

---

## Module 03 — Broadcasting

### Objective

Understand how the server communicates with multiple connected clients.

### Implementation

1. Open multiple browser tabs.
2. Connect each browser to the same Socket.IO server.
3. Send a message from one client.
4. Receive the message on the server.
5. Broadcast the message to connected clients.
6. Test different broadcasting methods.

### Important Concepts

- `io.emit()`
- `socket.emit()`
- `socket.broadcast.emit()`
- Broadcasting to all clients.
- Excluding the sender.

### Expected Result

Multiple clients should receive broadcast messages according to the selected broadcasting method.

---

## Module 04 — Rooms

### Objective

Understand how Socket.IO groups connected clients into logical communication channels.

### Implementation

1. Create two or more room identifiers.
2. Allow clients to select a room.
3. Emit a join-room event.
4. Join the socket to the selected room on the server.
5. Send messages to a specific room.
6. Implement leaving a room.
7. Test communication between different rooms.

### Important Concepts

- `socket.join()`
- `socket.leave()`
- `io.to()`
- `socket.to()`
- `socket.rooms`
- Room-based broadcasting.

### Expected Result

Clients belonging to the same room should receive room-specific messages without receiving messages from unrelated rooms.

---

## Module 05 — Acknowledgements

### Objective

Understand how Socket.IO confirms that an event has been processed.

### Implementation

1. Client emits a message event.
2. Client provides an acknowledgement callback.
3. Server receives the event.
4. Server processes the event.
5. Server invokes the acknowledgement callback.
6. Client receives the acknowledgement response.
7. Display the operation status.

### Important Concepts

- Callback acknowledgements.
- Acknowledgement payloads.
- Event confirmation.
- Timeout handling.

### Expected Result

The client should receive a response confirming whether the server successfully processed the requested event.

---

## Module 06 — Connection Lifecycle

### Objective

Understand the different stages of a socket connection.

### Implementation

1. Establish a socket connection.
2. Monitor the connection event.
3. Display the socket ID.
4. Monitor the disconnect event.
5. Display the connection status.
6. Test manual disconnection.
7. Observe server-side connection information.

### Important Concepts

- `connect`
- `disconnect`
- `disconnecting`
- `socket.connected`
- `socket.id`
- `io.engine.clientsCount`

### Expected Result

The application should correctly display and log connection and disconnection states.

---

## Module 07 — Automatic Reconnection

### Objective

Understand how Socket.IO handles unexpected network interruptions.

### Implementation

1. Establish a client-server connection.
2. Disconnect the network or stop the server.
3. Observe the connection failure.
4. Restore the network or restart the server.
5. Observe automatic reconnection attempts.
6. Listen for successful reconnection.
7. Display the updated connection status.

### Important Concepts

- Automatic reconnection.
- Reconnection attempts.
- Reconnection delay.
- Connection timeout.
- Connection recovery.
- Reconnection events.

### Expected Result

The client should attempt to reconnect when the connection is interrupted, according to its configured reconnection settings.

---

## Module 08 — Socket.IO Middleware

### Objective

Understand how middleware can process or validate socket connections.

### Implementation

1. Create a Socket.IO middleware.
2. Attach the middleware to the server.
3. Pass custom handshake information from the client.
4. Access the handshake data on the server.
5. Validate the provided information.
6. Allow or reject the connection.
7. Handle authentication errors.

### Important Concepts

- `io.use()`
- `socket.handshake`
- `socket.handshake.auth`
- `next()`
- Middleware errors.

### Expected Result

The server should accept or reject socket connections according to the middleware validation logic.

---

## Module 09 — Namespaces

### Objective

Understand how Socket.IO separates communication into different logical channels.

### Implementation

1. Create a custom namespace.
2. Connect a client to the default namespace.
3. Connect another client to the custom namespace.
4. Register event handlers for each namespace.
5. Exchange messages within each namespace.
6. Observe namespace isolation.

### Important Concepts

- Default namespace.
- Custom namespaces.
- `io.of()`
- Namespace-specific connections.
- Namespace-specific event handlers.

### Expected Result

Clients connected to different namespaces should communicate through their respective namespace channels.

---

## Module 10 — Volatile Events

### Objective

Understand events where receiving every message is not essential.

### Implementation

1. Create a simple event that sends frequently updated information.
2. Use a volatile event.
3. Test the event while the client is disconnected or not writable.
4. Observe the delivery behaviour.
5. Compare it with regular event emission.

### Important Concepts

- `socket.volatile.emit()`
- Volatile events.
- Event delivery behaviour.
- Real-time transient data.

### Expected Result

Understand when volatile events are useful, such as cursor movement or rapidly changing status information.

---

# 7. Development Roadmap

Follow the roadmap sequentially.

## Phase 1 — Environment Setup

Tasks:

- Initialize React with Vite.
- Initialize Node.js project.
- Install Express.
- Install Socket.IO.
- Install Socket.IO Client.
- Configure CORS.
- Create the HTTP server.
- Attach Socket.IO.
- Establish the first connection.

**Milestone:** Successful client-server connection.

## Phase 2 — Event Communication

Tasks:

- Create custom events.
- Emit events from the client.
- Listen for events on the server.
- Emit responses from the server.
- Listen for server events on the client.
- Experiment with event payloads.

**Milestone:** Successful bidirectional messaging.

## Phase 3 — Broadcasting

Tasks:

- Connect multiple clients.
- Experiment with `io.emit()`.
- Experiment with `socket.emit()`.
- Experiment with `socket.broadcast.emit()`.
- Compare the behaviour.

**Milestone:** Understand communication between multiple clients.

## Phase 4 — Room Management

Tasks:

- Create room identifiers.
- Implement joining rooms.
- Implement leaving rooms.
- Broadcast to individual rooms.
- Test room isolation.

**Milestone:** Successful room-based communication.

## Phase 5 — Acknowledgements

Tasks:

- Implement callback acknowledgements.
- Return success responses.
- Return failure responses.
- Implement acknowledgement timeouts.

**Milestone:** Understand event confirmation.

## Phase 6 — Connection Management

Tasks:

- Monitor connection status.
- Handle disconnections.
- Experiment with automatic reconnection.
- Test network interruptions.
- Explore connection recovery.

**Milestone:** Understand connection lifecycle management.

## Phase 7 — Advanced Concepts

Tasks:

- Implement middleware.
- Explore namespaces.
- Experiment with volatile events.
- Compare the behaviour of different communication methods.

**Milestone:** Understand the additional Socket.IO capabilities.

## Phase 8 — Documentation and Review

Tasks:

- Review each experiment.
- Document important concepts.
- Record implementation observations.
- Clean up unused code.
- Update README.md.
- Prepare the project for GitHub.

**Milestone:** Complete Socket.IO learning playground.

---

# 8. Testing Strategy

Test every experiment independently.

| Test | Expected Behaviour |
|---|---|
| Connect client | Server receives connection |
| Disconnect client | Server receives disconnect |
| Emit custom event | Server receives payload |
| Server response | Client receives response |
| Broadcast message | All intended clients receive it |
| Join room | Client joins selected room |
| Room message | Only intended room members receive it |
| Leave room | Client leaves selected room |
| Acknowledgement | Client receives confirmation |
| Stop server | Client detects connection failure |
| Restart server | Client attempts reconnection |
| Invalid middleware data | Connection is rejected |
| Separate namespaces | Events remain namespace-specific |
| Volatile event | Understand conditional delivery behaviour |

---

# 9. Learning Documentation

Create a README.md file and document each experiment.

Use this format:

## Experiment Name

**Objective:** What are you trying to understand?

**Concept:** Which Socket.IO concept is involved?

**Implementation:** How did you implement it?

**Observation:** What happened during testing?

**Conclusion:** What did you learn?

**Difference:** How does this behaviour compare with native WebSocket (`ws`)?

This documentation will help reinforce your understanding and become a useful reference when building the portfolio application.

---

# 10. Project Completion Criteria

The playground will be considered complete when:

- Basic Socket.IO connection works.
- Client and server can exchange custom events.
- Multiple clients can communicate.
- Broadcasting methods are understood.
- Room-based communication works.
- Acknowledgements are implemented.
- Connection and disconnection events are handled.
- Automatic reconnection is tested.
- Middleware is implemented.
- Namespaces are understood.
- Volatile events are explored.
- Every experiment is documented.

---

# 11. Next Project

After completing Socket.IO Playground, move to the next project:

**Real-Time Chat Application — Portfolio Project**

The next project will apply the concepts learned here to build a complete application.

It will introduce:

- Authentication and authorization.
- One-to-one messaging.
- Group messaging.
- MongoDB message persistence.
- Online/offline presence.
- Typing indicators.
- Message delivery and read receipts.
- Production-oriented error handling.

The Socket.IO Playground should remain a learning reference rather than becoming a production application.

---

# Final Project Goal

Develop a practical understanding of Socket.IO by experimenting with its core features, testing their behaviour, and documenting the implementation.

The ultimate objective is to become comfortable enough with Socket.IO to independently design and implement a real-time communication application.