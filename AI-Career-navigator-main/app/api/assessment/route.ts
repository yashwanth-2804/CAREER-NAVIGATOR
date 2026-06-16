import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();
    
    const { userId, personalityType, recommendedCareers, skillGaps } = await req.json();

    // Update user with assessment results
    await User.findByIdAndUpdate(userId, {
      assessmentResults: {
        personalityType,
        recommendedCareers,
        skillGaps
      }
    });

    return NextResponse.json({ 
      message: "Assessment results saved successfully" 
    });
  } catch (error) {
    console.error("Assessment error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}