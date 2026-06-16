// src/app/api/chat/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ChatInteraction from "@/models/ChatInteraction";
import { betterMatch } from "@/lib/search"; // Changed from bestMatch to betterMatch
import data from "@/data/qa.json";

export async function POST(req: Request) {
  try {
    // Connect to MongoDB
    await connectDB();
    
    const { message, userId } = await req.json();

    if (!message) {
      return NextResponse.json({ reply: "❌ No message provided." }, { status: 400 });
    }

    // Use the enhanced matching function (changed from bestMatch to betterMatch)
    const match = await betterMatch(message, data);

    const reply = match && match.score > 0.3
      ? match.item.a
      : "🤔 Sorry, I don't have an answer for that yet. Try asking about careers or skills!";

    const confidence = match ? match.score : 0;

    // Save interaction to database
    try {
      const interaction = new ChatInteraction({
        question: message,
        answer: reply,
        userId: userId || null,
        confidenceScore: confidence
      });
      await interaction.save();
    } catch (dbError) {
      // If MongoDB fails, still return the response - your chat still works!
      console.error("Database save error (non-critical):", dbError);
    }

    // Return the same response format as before
    return NextResponse.json({ reply, confidence });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}