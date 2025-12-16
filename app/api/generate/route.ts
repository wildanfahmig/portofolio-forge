import { generateProjectIdea } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { interest, role, company } = await request.json();
    
    if (!interest || !role || !company) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const projectSpec = await generateProjectIdea(interest, role, company);
    return NextResponse.json(projectSpec);
  } catch (error: any) {
    console.error("Error generating idea:", error);
    const message = error.message?.includes("429") 
      ? "Gemini API Rate Limit Exceeded. Please try again in a minute." 
      : "Failed to generate project idea";
      
    return NextResponse.json(
      { error: message },
      { status: error.message?.includes("429") ? 429 : 500 }
    );
  }
}
