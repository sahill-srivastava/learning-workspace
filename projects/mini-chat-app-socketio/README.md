# Mini Chat App – Socket.IO

A real-time one-to-one chat application built to understand and explore the fundamentals of the Socket.IO library. This project focuses on real-time client-server communication, private messaging, user management, and conversation handling.

## Overview

Mini Chat App is a learning-focused project where multiple users can connect to a server, see other active users, initiate private conversations, and exchange messages in real time.

The primary objective of this project is to understand how Socket.IO works and how real-time communication can be integrated into a React application.

## Features

- **User Registration:** Register with a username and establish a Socket.IO connection.
- **Active Users:** Display currently connected users.
- **One-to-One Chat:** Initiate private conversations between two users.
- **Real-Time Messaging:** Send and receive messages instantly.
- **Conversation Management:** Create and identify private conversations.
- **Message Management:** Maintain messages associated with their respective conversations.
- **Live User Updates:** Update the active user list when someone connects or disconnects.
- **Dynamic Chat UI:** Display sender and receiver messages with different alignments.

## Tech Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Socket.IO Client

### Backend
- Node.js
- Express.js
- Socket.IO

### Data Storage
- JavaScript arrays (in-memory storage)
- No database integration

## Project Structure

```text
mini-chat-app-socketio/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── server.js
│   │   └── ...
│   └── package.json
│
└── README.md
```

*The structure above represents the main organization; individual files may vary.*

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd mini-chat-app-socketio
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

```bash
cd client
npm run dev
```

Check the respective `package.json` scripts if your development commands differ.

## Socket.IO Implementation

This project explores several important Socket.IO concepts:

| Concept | Implementation |
|---|---|
| Connection | `io.on("connection")` |
| Event listening | `socket.on()` |
| Sending events | `socket.emit()` |
| Broadcasting | `socket.broadcast.emit()` |
| Global broadcasting | `io.emit()` |
| Specific client targeting | `io.to(socketId).emit()` |
| Disconnection | `socket.on("disconnect")` |

### Main Communication Flow

1. A client establishes a connection with the Socket.IO server.
2. The user registers with a username.
3. The server maintains connected users.
4. Users can select another active user to initiate a private conversation.
5. The server identifies the relevant conversation.
6. Messages are exchanged between the sender and receiver.
7. Both clients update their chat interfaces in real time.
8. When a client disconnects, the server updates the active user list.

## Learning Objectives

The project helped explore:

- WebSocket-based real-time communication through Socket.IO.
- Client-server event-driven architecture.
- Managing multiple connected clients.
- Targeting specific socket connections.
- Creating private conversations.
- Managing messages and conversations using JavaScript arrays.
- Integrating Socket.IO events with React state.
- Handling connection and disconnection events.
- Debugging real-time state synchronization and UI rendering issues.

## Current Limitations

This is a learning project, not a production-ready messaging application.

- No database persistence.
- No authentication or authorization.
- No message history after server restart.
- No file or media sharing.
- No group chat functionality.
- No message delivery or read receipts.

Application data is currently maintained in server-side memory and is lost when the server restarts.

## Future Improvements

Potential improvements for future versions:

- MongoDB integration for persistent data.
- User authentication and authorization.
- Group conversations.
- Typing indicators.
- Message delivery and read receipts.
- File and image sharing.
- Improved conversation management.

## Project Purpose

This project was developed for educational purposes to gain practical experience with the Socket.IO library and understand real-time communication in full-stack JavaScript applications.

**Built with React.js, Node.js, Express.js and Socket.IO.**