const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function testGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("❌ No API Key found in .env.local");
    process.exit(1);
  }
  console.log("✅ API Key found");

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  try {
    console.log("🔍 Listing available models...");
    const models = await genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Dummy init to access method if needed, or better:
    // Actually SDK structure for listModels might differ. Let's use the correct method if possible or just try a standard one.
    // The google-generative-ai SDK usually doesn't expose listModels directly on the main class in all versions?
    // Let's stick to a simple generation but with a try-catch blocks for different models.

    const modelsToTry = ["gemini-2.0-flash-exp", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];

    for (const modelName of modelsToTry) {
      console.log(`\nTesting model: ${modelName}`);
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Hello");
        const response = await result.response;
        console.log(`✅ Success with ${modelName}:`, response.text());
        return; // Exit on first success
      } catch (e) {
        console.log(`❌ Failed with ${modelName}: ${e.message}`);
      }
    }
  } catch (error) {
    console.error("❌ Fatal Error:", error.message);
  }
}

testGemini();
