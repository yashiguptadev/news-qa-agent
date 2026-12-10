import { config } from "dotenv";
config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";

const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-3.5-flash-lite",
  temperature: 0.2,
  apiKey: process.env.GOOGLE_API_KEY,
});

const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY, {
  location: "Jaipur, Rajasthan, India", // change to your region
});

// Question comes from the command line, e.g. node agent.js latest ISRO news
const question = process.argv.slice(2).join(" ") || "latest news in Jaipur";

// Step 1: search the web live
const searchResults = await searchTool.invoke(question + " latest news");

// Step 2: answer using only the search results
const answer = await model.invoke(
  `You are a news assistant. Using ONLY the search results below, answer the question. ` +
  `If the results don't contain the answer, say so.\n\n` +
  `Question: ${question}\n\nSearch results:\n${searchResults}`
);

console.log("🧠", answer.content);
