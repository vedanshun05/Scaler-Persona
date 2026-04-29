import { GoogleGenerativeAI } from "@google/generative-ai";
import { PERSONAS } from "./personas";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined in environment variables");
}

const genAI = new GoogleGenerativeAI(apiKey);

// Models to try in order — falls back if one is rate-limited or unavailable
const MODEL_FALLBACKS = [
  "gemini-3-flash-preview",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
];

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
  reasoning?: string;
}

interface ReasoningStep {
  step: string;
  content: string;
}

async function sendWithRetry(
  systemPrompt: string,
  history: ChatMessage[],
  userMessage: string,
  retries = 3,
  responseMimeType?: string
): Promise<string> {
  let lastError;

  for (let modelName of MODEL_FALLBACKS) {
    for (let i = 0; i < retries; i++) {
      try {
        const model = genAI.getGenerativeModel({ 
          model: modelName,
          systemInstruction: systemPrompt,
          generationConfig: responseMimeType ? { responseMimeType } : undefined
        });

        const chat = model.startChat({
          history: history.map(h => ({ role: h.role, parts: h.parts })),
        });

        const result = await chat.sendMessage(userMessage);
        const response = await result.response;
        return response.text();
      } catch (err: any) {
        lastError = err;
        console.error(`Error with model ${modelName} on attempt ${i + 1}:`, err);
        
        // If it's a 404 (model not found) or 401 (invalid key), don't retry this model
        if (err.status === 404 || err.status === 401) break;
        
        // Wait before retry
        await sleep(Math.pow(2, i) * 1000);
      }
    }
  }

  throw lastError || new Error("All models failed after multiple retries");
}

export async function getChatResponse(
  personaId: string,
  previousHistory: ChatMessage[]
): Promise<{ text: string; reasoning: string }> {
  const persona = PERSONAS[personaId as keyof typeof PERSONAS];
  if (!persona) throw new Error("Invalid persona ID");

  const systemPrompt = persona.systemPrompt;
  const userMessage = previousHistory[previousHistory.length - 1].parts[0].text;
  const history = previousHistory.slice(0, -1);
  
  if (systemPrompt.includes("START | THINK | EVALUATE | OUTPUT") || systemPrompt.includes("REASONING FORMAT")) {
    return getCoTResponse(systemPrompt, history, userMessage);
  }

  const text = await sendWithRetry(systemPrompt, history, userMessage);
  return { text, reasoning: "" };
}

// Legacy alias for compatibility
export const getGeminiChatResponse = getChatResponse;

async function getCoTResponse(
  systemPrompt: string,
  history: ChatMessage[],
  userMessage: string
): Promise<{ text: string; reasoning: string }> {
  const messages = [...history];
  let currentPrompt = userMessage;
  let fullReasoning = "";

  // Maximum 10 iterations to prevent infinite loops
  for (let i = 0; i < 10; i++) {
    const response = await sendWithRetry(
      systemPrompt,
      messages,
      currentPrompt,
      2,
      "application/json"
    );

    try {
      // Strip markdown code blocks if present
      const cleanResponse = response.replace(/^```json\n?|\n?```$/g, "").trim();
      const parsed = JSON.parse(cleanResponse);
      
      // CASE 1: The model returned a full array of steps in one go
      if (Array.isArray(parsed)) {
        let outputText = "";
        let stepsReasoning = "";
        
        parsed.forEach((item: ReasoningStep) => {
          if (item.step === "OUTPUT") {
            outputText = item.content;
          } else {
            stepsReasoning += `${item.step}: ${item.content}\n\n`;
          }
        });

        if (outputText) {
          return { text: outputText, reasoning: fullReasoning + stepsReasoning };
        }
        const lastItem = parsed[parsed.length - 1];
        return { text: lastItem.content || response, reasoning: fullReasoning + stepsReasoning };
      }

      // CASE 2: The model returned a single step object
      const step = parsed.step || (parsed.reasoning && parsed.reasoning[0]?.step);
      const content = parsed.content || (parsed.reasoning && parsed.reasoning[0]?.content);

      if (!step || !content) {
        return { text: response, reasoning: fullReasoning };
      }

      if (step === "OUTPUT") {
        return { text: content, reasoning: fullReasoning };
      }

      // Record reasoning
      fullReasoning += `${step}: ${content}\n\n`;
      
      // Add to context for next step
      messages.push({ role: "user", parts: [{ text: userMessage }] });
      messages.push({ role: "model", parts: [{ text: response }] });
      
      // Continue thinking
      currentPrompt = "Continue your reasoning process.";

    } catch (e) {
      console.error("Failed to parse CoT response:", e);
      return { text: response, reasoning: fullReasoning };
    }
  }

  return { text: "Reasoning limit reached.", reasoning: fullReasoning };
}
