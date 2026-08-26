import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true, maxlength: 30 },
  text: { type: String, required: true, trim: true, maxlength: 500 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Message", messageSchema);
