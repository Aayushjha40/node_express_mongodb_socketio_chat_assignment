import { Router } from "express";
import Message from "../models/Message.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }).limit(100).lean();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Unable to load chat history." });
  }
});

router.post("/", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const text = String(req.body.text || "").trim();

    if (!username || !text) {
      return res.status(400).json({ error: "Username and message are required." });
    }
    if (username.length > 30 || text.length > 500) {
      return res.status(400).json({ error: "Input is too long." });
    }

    const message = await Message.create({ username, text });
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: "Unable to save message." });
  }
});

export default router;
