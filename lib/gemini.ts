import { GoogleGenerativeAI } from "@google/generative-ai";
import { ProjectSpec } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateProjectIdea(
  interest: string,
  role: string,
  company: string
): Promise<ProjectSpec> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

  // Optimization: specific experimental models have strict rate limits (e.g. 2.0-flash-exp).
  // We combine the "Reconnaissance" and "Synthesis" steps into a single prompt 
  // to halve our API usage (1 call instead of 2).

  const combinedPrompt = `
    You are an expert Senior Engineering Manager helping a Junior Engineer build an impressive portfolio.
    
    INPUTS:
    - User Interest: ${interest}
    - Target Role: ${role}
    - Target Company: ${company}

    TASK:
    1. ANALYZE ${company}: Identify their tech stack, engineering culture, and 2-3 key technical challenges they face.
    2. SYNTHESIZE a "Project Spec": Create a complex project idea for a ${role} that combines their interest in ${interest} with ${company}'s domain.
    
    3. PLAN: Break down the execution into 4-5 high-level implementation steps. For EACH step, include a specific "AI Tip" on how to use LLMs (ChatGPT/Claude) to accelerate that specific step.
    4. INSPIRE: Write a motivational call to action for the user.
    
    OUTPUT:
    Return ONLY a raw JSON object (no markdown formatting) with the following structure:
    {
      "title": "A catchy, impressive project title",
      "whyItMatters": "A paragraph explaining why this project specifically impresses ${company}. Use bullet points and bold text for readability.",
      "techStackDefense": "A paragraph justifying the tech stack. Use bullet points and bold text for readability.",
      "implementationSteps": ["Step 1: **Action**: \n Description... \n\n > **AI Tip**: ...", "Step 2..."],
      "callToAction": "A short, punchy sentence encouraging them to start building."
    }
  `;

  const result = await model.generateContent(combinedPrompt);
  const text = result.response.text();
  
  try {
    // Clean up markdown code blocks if present (Gemini sometimes adds them despite instructions)
    const jsonStr = text.replace(/^```json\s*/, "").replace(/\s*```$/, "").trim();
    return JSON.parse(jsonStr) as ProjectSpec;
  } catch (e) {
    console.error("Failed to parse JSON", text);
    throw new Error("Failed to generate project idea (Invalid JSON from AI)");
  }
}
