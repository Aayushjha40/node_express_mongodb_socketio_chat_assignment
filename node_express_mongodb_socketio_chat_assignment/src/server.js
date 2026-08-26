import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import { Server } from "socket.io";
import messagesRouter from "./routes/messages.js";
import Message from "./models/Message.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "chat-api", timestamp: new Date().toISOString() });
});

app.use("/api/messages", messagesRouter);

io.on("connection", (socket) => {
  socket.on("join", (username) => {
    socket.data.username = String(username || "Guest").trim().slice(0, 30) || "Guest";
    socket.broadcast.emit("system", `${socket.data.username} joined the chat`);
  });

  socket.on("chat:message", async ({ text }) => {
    const username = socket.data.username || "Guest";
    const cleanText = String(text || "").trim().slice(0, 500);
    if (!cleanText) return;

    try {
      const message = await Message.create({ username, text: cleanText });
      io.emit("chat:message", message.toObject());
    } catch {
      socket.emit("chat:error", "Message could not be saved.");
    }
  });

  socket.on("disconnect", () => {
    if (socket.data.username) {
      socket.broadcast.emit("system", `${socket.data.username} left the chat`);
    }
  });
});

const port = Number(process.env.PORT || 3000);
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/chat_assignment";

async function start() {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error("Start MongoDB locally or configure MONGODB_URI in .env");
    process.exit(1);
  }

  server.listen(port, () => {
    console.log(`Chat app running at http://localhost:${port}`);
  });
}

start();
export { app, server };
