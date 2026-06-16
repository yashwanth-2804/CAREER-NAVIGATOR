import mongoose from 'mongoose';

const ChatInteractionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  confidenceScore: Number,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.models.ChatInteraction || mongoose.model('ChatInteraction', ChatInteractionSchema);