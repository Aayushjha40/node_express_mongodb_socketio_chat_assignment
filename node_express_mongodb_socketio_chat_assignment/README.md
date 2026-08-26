# Node.js + Express + MongoDB + Socket.io Chat Assignment

## Overview

This project is a complete real-time chat application created for the Node.js assignment.

It demonstrates:

- Node.js architecture
- Express.js server
- REST API
- MongoDB database
- Mongoose ODM
- Socket.io real-time communication
- Chat history
- User join/leave notifications
- Input validation
- Mocha automated tests
- Responsive frontend
- Environment configuration
- GitHub submission workflow

## Requirements

Install:

- Node.js 18+
- npm
- MongoDB Community Server OR MongoDB Atlas
- VS Code
- Git

Check Node/npm:

```bash
node --version
npm --version
```

## 1. Install Dependencies

Open this project folder in a terminal:

```bash
npm install
```

## 2. Configure MongoDB

Copy:

```text
.env.example
```

to:

```text
.env
```

Default local configuration:

```text
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/chat_assignment
```

Make sure MongoDB is running.

### MongoDB Atlas option

Create a MongoDB Atlas cluster and replace `MONGODB_URI` with your Atlas connection string.

Never upload `.env` to GitHub.

## 3. Start the Application

Development:

```bash
npm run dev
```

Normal start:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## 4. Test the Application

Open two browser windows.

1. Enter a different username in each window.
2. Join the chat.
3. Send a message from one window.
4. The other window should receive it instantly.
5. Restart the server.
6. Existing messages should remain because they are stored in MongoDB.

## 5. REST API Endpoints

### Health

```text
GET /api/health
```

Example:

```bash
curl http://localhost:3000/api/health
```

### Get Chat History

```text
GET /api/messages
```

### Create Message

```text
POST /api/messages
Content-Type: application/json
```

Body:

```json
{
  "username": "Aayush",
  "text": "Hello from API"
}
```

## 6. Socket.io Events

Client → server:

```text
join
chat:message
```

Server → client:

```text
chat:message
system
chat:error
```

## 7. Run Automated Tests

```bash
npm test
```

The tests are located in:

```text
test/messages.test.js
```

They demonstrate validation and API response contract testing.

## 8. Project Structure

```text
node_express_mongodb_socketio_chat/
│
├── src/
│   ├── models/
│   │   └── Message.js
│   ├── routes/
│   │   └── messages.js
│   └── server.js
│
├── public/
│   ├── index.html
│   └── styles.css
│
├── test/
│   └── messages.test.js
│
├── docs/
│   └── report.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 9. Architecture

```text
                    ┌──────────────┐
                    │   Browser    │
                    │ Chat Client  │
                    └──────┬───────┘
                           │
                    HTTP / Socket.io
                           │
                    ┌──────▼───────┐
                    │ Node +       │
                    │ Express      │
                    └──────┬───────┘
                           │
                 ┌─────────┴─────────┐
                 │                   │
          REST API             Socket.io
                 │                   │
                 └─────────┬─────────┘
                           │
                    ┌──────▼───────┐
                    │   MongoDB     │
                    │ Chat History  │
                    └───────────────┘
```

## 10. Important Concepts

### Node.js

Runtime environment for executing JavaScript on the server.

### Express

Framework for creating routes and HTTP APIs.

### MongoDB

NoSQL document database used for storing chat messages.

### Mongoose

ODM used to define the Message schema and communicate with MongoDB.

### Socket.io

Library for real-time bidirectional communication.

### Mocha

JavaScript test runner.

### Chai / Assertions

Used for readable test assertions. The included tests use Node's strict assertions so they run reliably with the current ESM setup; Chai is also included in the project dependencies for extension.

## 11. Common Problems

### MongoDB connection error

Make sure MongoDB is running and check:

```text
MONGODB_URI
```

in `.env`.

### Port already in use

Change:

```text
PORT=3000
```

to another port, such as:

```text
PORT=4000
```

### Socket messages not appearing

Open the browser console and verify that the server is running. Also check that both browser windows are connected.

## 12. GitHub Submission

Create a repository:

```text
node-express-mongodb-socketio-chat
```

Then:

```bash
git init
git add .
git commit -m "Add Node.js real-time chat assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/node-express-mongodb-socketio-chat.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

Do NOT commit:

```text
.env
node_modules/
```

## 13. Screenshots for Report

Take screenshots of:

1. Project running in browser
2. Login screen
3. Two users connected
4. Real-time message exchange
5. MongoDB messages collection
6. `/api/health` response
7. `/api/messages` response
8. Socket.io code
9. Mocha test output
10. Project folder in VS Code
11. GitHub repository

## 14. Assignment Presentation Script

> I developed a real-time chat application using Node.js, Express.js, MongoDB and Socket.io. Express provides the REST API and server functionality, while MongoDB stores chat history. Socket.io provides real-time bidirectional communication, allowing messages to appear instantly for connected users. I also added input validation and automated tests using Mocha. The application demonstrates how Node.js, databases, REST APIs and WebSocket-style communication can work together in a modern web application.

## 15. Final Checklist

- [ ] Install Node.js
- [ ] Install/start MongoDB
- [ ] Run `npm install`
- [ ] Create `.env`
- [ ] Start server
- [ ] Open chat application
- [ ] Test two users
- [ ] Verify chat history
- [ ] Test REST endpoints
- [ ] Run `npm test`
- [ ] Capture screenshots
- [ ] Create GitHub repository
- [ ] Push source code
- [ ] Confirm `.env` is not uploaded
- [ ] Submit GitHub link
