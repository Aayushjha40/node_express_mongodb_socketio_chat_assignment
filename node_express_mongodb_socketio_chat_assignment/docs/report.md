# Node.js, Express, MongoDB & Socket.io Chat — Assignment Report

## 1. Introduction

Node.js is a JavaScript runtime built on Chrome's V8 engine. It enables JavaScript to run on the server and is widely used for APIs, web applications and real-time systems.

This assignment demonstrates a complete backend project using Node.js, Express.js, MongoDB, Socket.io, Mocha and Chai-style assertions.

## 2. Node.js Architecture

Node.js uses an event-driven, non-blocking I/O model. Instead of creating a separate thread for every request, Node.js can handle many I/O operations asynchronously through its event loop.

Basic flow:

```text
Client
  ↓
HTTP Request
  ↓
Node.js Event Loop
  ↓
Express Route
  ↓
Business Logic / MongoDB
  ↓
HTTP Response
```

## 3. Express.js

Express is a lightweight Node.js framework for creating HTTP servers and APIs.

The project uses Express for:

- Routing
- JSON request parsing
- Static file serving
- API endpoints
- Health checks

Example:

```javascript
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
```

## 4. MongoDB Integration

MongoDB is a document-oriented NoSQL database. Mongoose is used as the ODM layer.

Message schema:

```javascript
const messageSchema = new mongoose.Schema({
  username: String,
  text: String,
  createdAt: Date
});
```

Messages are stored in MongoDB and loaded when a user enters the chat.

## 5. REST API

The project includes:

### GET

```text
GET /api/messages
```

Returns recent chat history.

### POST

```text
POST /api/messages
```

Creates a new message after validating username and text.

### Health Check

```text
GET /api/health
```

Checks whether the API is running.

## 6. Socket.io

Socket.io provides real-time, bidirectional communication between the browser and server.

Flow:

```text
User A
  ↓
Socket.io
  ↓
Node.js Server
  ↓
MongoDB
  ↓
Socket.io broadcast
  ↓
User B
```

The server listens for:

```javascript
socket.on("chat:message", ...)
```

and broadcasts:

```javascript
io.emit("chat:message", message);
```

## 7. Chat Features

The application supports:

- User name entry
- Real-time messaging
- MongoDB chat history
- Join notification
- Leave notification
- Online/disconnected status
- Input validation
- Responsive UI

## 8. Testing

Mocha is used as the test runner.

Run:

```bash
npm test
```

Tests cover:

- Message validation
- Empty message handling
- Username length constraints
- API response field expectations

## 9. Security Best Practices

For production applications:

- Validate and sanitize user input.
- Use environment variables for database credentials.
- Never commit `.env`.
- Use HTTPS/WSS.
- Add authentication and authorization.
- Rate-limit APIs.
- Limit message sizes.
- Add logging and monitoring.
- Use MongoDB access controls.
- Escape or safely render user-generated content.

The demo safely inserts message text using DOM `textContent`.

## 10. Deployment

Possible deployment architecture:

```text
Browser
   ↓
HTTPS
   ↓
Node.js / Express Server
   ↓
Socket.io
   ↓
MongoDB Atlas
```

The project can be deployed to services that support Node.js and WebSockets. MongoDB Atlas can be used for a cloud database.

## 11. Conclusion

This project demonstrates the fundamentals of Node.js and Express, MongoDB database integration, real-time communication with Socket.io, and automated testing with Mocha. It provides a practical example of how modern JavaScript technologies can work together to build a real-time application.
