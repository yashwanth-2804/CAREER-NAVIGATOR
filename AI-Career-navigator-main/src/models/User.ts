import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ['student', 'career_changer'], required: true },
  skills: [String],
  interests: [String],
  assessmentResults: {
    personalityType: String,
    recommendedCareers: [String],
    skillGaps: [String]
  },
  chatHistory: [{
    question: String,
    answer: String,
    timestamp: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);