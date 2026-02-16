import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey });
};

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
console.log("Using model:", GEMINI_MODEL);

function parseGeminiResponse<T>(text: string): T {
  try {
    return JSON.parse(text) as T;
  } catch (e) {
    console.warn("JSON parse failed, attempting fallback extraction", e);
    const match = text.match(/```json\n([\s\S]*?)\n```/);
    if (match?.[1]) return JSON.parse(match[1]) as T;
    const match2 = text.match(/```\n([\s\S]*?)\n```/);
    if (match2?.[1]) return JSON.parse(match2[1]) as T;
    const firstOpen = text.indexOf("{");
    const lastClose = text.lastIndexOf("}");
    if (firstOpen !== -1 && lastClose !== -1) {
      return JSON.parse(text.substring(firstOpen, lastClose + 1)) as T;
    }
    throw new Error("Failed to parse Gemini response");
  }
}

export interface Vibe {
  id: string;
  emoji: string;
  label: string;
  promptContext: string;
  color: string;
}

export interface GeminiProjectResponse {
  title: string;
  description: string;
  difficulty: string;
  starterCode: string;
  testCases: string[];
  hints: string[];
  constraints?: string[];
}

export interface GeminiReviewResponse {
  rating: number;
  feedback: string;
  tips: string[];
  improvedCode: string;
  primaryWeakness?: string;
}

export interface GeminiLearningResponse {
  strengths: string[];
  weaknesses: string[];
  recommendedTopics: string[];
  newTechSuggestion: string;
  rationale: string;
}

export interface WeeklyInsight {
  weekSummary: string;
  topStrength: string;
  primaryWeakness: string;
  focusVibeRecommendation: string;
  actionPlan: string[];
}

export interface ProjectSummary {
  title: string;
  language: string;
  rating?: number;
  difficulty?: string;
  feedback?: string;
  timestamp?: number;
}

export async function generateProject(
  vibe: Vibe,
  techStack: string[],
  difficultyLevel: string,
  isInterviewMode: boolean = false,
  focusTopic?: string
): Promise<GeminiProjectResponse> {
  const ai = getAI();
  const techStackStr = techStack.length > 0 ? techStack.join(", ") : "JavaScript/TypeScript";
  let systemContext = "You are VibeBot, an expert coding mentor.";
  let taskPrompt = `Generate a micro-project based on the vibe: ${vibe.label}.`;
  if (focusTopic) {
    taskPrompt += ` CRITICAL REQUIREMENT: The project MUST focus on practicing "${focusTopic}". Ensure the user uses these concepts.`;
  }
  if (isInterviewMode) {
    systemContext =
      "You are a FAANG Senior Interviewer. Your goal is to generate a realistic technical interview question (LeetCode Medium/Hard style).";
    taskPrompt = `Generate a coding interview question.
    Focus on: Data Structures, Algorithms, or System Design snippets.
    Language: ${techStackStr}.
    Difficulty: ${difficultyLevel}.
    Include 2 strict constraints (e.g., Time Complexity O(n), Space Complexity O(1)).
    ${focusTopic ? `Specific Topic Focus: ${focusTopic}` : ""}`;
  } else {
    taskPrompt += ` Difficulty: ${difficultyLevel}. Tech Stack: ${techStackStr}.`;
  }
  const systemInstruction = `${systemContext}
  CRITICAL FORMATTING RULES:
  1. Return ONLY raw JSON.
  2. In the 'starterCode' field, you MUST use actual newline characters (\\n) to format the code nicely.
  3. Indent code with 2 spaces.`;
  const prompt = `
  User Vibe: ${vibe.label} (${vibe.emoji})
  Context: ${vibe.promptContext}
  Tech Stack: ${techStackStr}
  Current Skill Level: ${difficultyLevel}
  ${focusTopic ? `Active Skill Tree Node: ${focusTopic}` : ""}
  
  Generate JSON with:
  1. Title.
  2. Description.
  3. Difficulty label.
  4. Starter code (formatted).
  5. 3 distinct test cases.
  6. 2 hints.
  ${isInterviewMode ? "7. A list of 2 constraints string." : ""}
  `;
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          starterCode: { type: Type.STRING },
          testCases: { type: Type.ARRAY, items: { type: Type.STRING } },
          hints: { type: Type.ARRAY, items: { type: Type.STRING } },
          constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "description", "starterCode", "testCases", "hints"],
      },
    },
  });
  if (!response.text) throw new Error("No text returned from Gemini");
  return parseGeminiResponse<GeminiProjectResponse>(response.text);
}

export async function generateJobChallenge(
  jobDescription: string,
  techStack: string[]
): Promise<GeminiProjectResponse> {
  const ai = getAI();
  const techStackStr = techStack.join(", ");
  const systemInstruction = `You are a Hiring Manager creating a technical screening assessment based on a specific Job Description.
  Analyze the JD provided, extract the most critical technical skill (e.g., React hooks, Python Data Analysis, SQL Optimization), and create a coding challenge that tests exactly that.
  
  CRITICAL FORMATTING RULES:
  1. Return ONLY raw JSON.
  2. 'starterCode' must have real newline characters (\\n).
  `;
  const prompt = `
  Job Description:
  ${jobDescription}

  Candidate Tech Stack: ${techStackStr}

  Task: Create a practical coding assessment relevant to this job. 
  If the JD mentions specific libraries (e.g. Redux, Pandas, AWS SDK), use them if possible.
  
  Generate JSON:
  1. Title (e.g., "Senior React Assessment: Custom Hooks").
  2. Description (Explain the task and why it relates to the JD).
  3. Difficulty (Based on JD seniority).
  4. Starter Code.
  5. Test Cases.
  6. Hints.
  7. Constraints (e.g., "Must use functional components").
  `;
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          starterCode: { type: Type.STRING },
          testCases: { type: Type.ARRAY, items: { type: Type.STRING } },
          hints: { type: Type.ARRAY, items: { type: Type.STRING } },
          constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "description", "starterCode", "testCases", "hints"],
      },
    },
  });
  if (!response.text) throw new Error("No text returned");
  return parseGeminiResponse<GeminiProjectResponse>(response.text);
}

export async function reviewCode(
  projectTitle: string,
  userCode: string,
  techStack: string[]
): Promise<GeminiReviewResponse> {
  const ai = getAI();
  const techStackStr = techStack.length > 0 ? techStack.join(", ") : "General Programming";
  const systemInstruction = `You are a strict senior engineer. 
    Analyze the user's submission for "${projectTitle}".
    Tech Stack: ${techStackStr}.
    
    Identify the PRIMARY weakness category from this list: "logicErrors", "edgeCases", "performance", "readability", "testing".
    
    CRITICAL FORMATTING RULES:
    1. The 'improvedCode' MUST be a raw string.
    2. Do NOT wrap 'improvedCode' in markdown (backticks).
    3. Use actual newline characters (\\n) and 2-space indentation for the code.`;
  const prompt = `
    Project: ${projectTitle}
    User Submission:
    ${userCode}
    `;
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rating: { type: Type.NUMBER },
          feedback: { type: Type.STRING },
          tips: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvedCode: { type: Type.STRING },
          primaryWeakness: { type: Type.STRING },
        },
        required: ["rating", "feedback", "tips", "improvedCode"],
      },
    },
  });
  if (!response.text) throw new Error("No text returned from Gemini");
  return parseGeminiResponse<GeminiReviewResponse>(response.text);
}

export async function getLearningAdvice(
  history: ProjectSummary[],
  techStack: string[]
): Promise<GeminiLearningResponse> {
  const ai = getAI();
  const historySummary = history
    .map((p) => `- ${p.title} (${p.language}): Rating ${p.rating ?? "?"}/10`)
    .join("\n");
  const techStackStr = techStack.join(", ");
  const systemInstruction = "You are a career coach. Analyze project history to suggest a learning path.";
  const prompt = `
    Current Tech Stack: ${techStackStr}
    Project History:
    ${historySummary}
    
    Provide:
    1. Strengths.
    2. Weaknesses.
    3. Recommended Topics.
    4. New Tech Suggestion.
    5. Rationale.
    `;
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
          newTechSuggestion: { type: Type.STRING },
          rationale: { type: Type.STRING },
        },
        required: ["strengths", "weaknesses", "recommendedTopics", "newTechSuggestion", "rationale"],
      },
    },
  });
  if (!response.text) throw new Error("No text returned from Gemini");
  return parseGeminiResponse<GeminiLearningResponse>(response.text);
}

export async function generateWeeklyInsights(history: ProjectSummary[]): Promise<WeeklyInsight> {
  const ai = getAI();
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentProjects = history.filter(
    (p) => (p.timestamp ?? 0) > sevenDaysAgo && p.rating !== undefined
  );
  if (recentProjects.length === 0) {
    return {
      weekSummary:
        "It's quiet... too quiet. You haven't submitted any projects this week! Start a streak to get insights.",
      topStrength: "Potential",
      primaryWeakness: "Inconsistency",
      focusVibeRecommendation: "Lazy",
      actionPlan: [
        "Complete one 'Lazy' vibe project today.",
        "Set a daily reminder.",
        "Review basics.",
      ],
    };
  }
  const summary = recentProjects
    .map(
      (p) =>
        `- Project: ${p.title} (${p.difficulty ?? "?"}). Score: ${p.rating}/10. Weakness detected: ${p.feedback ?? "None"}`
    )
    .join("\n");
  const systemInstruction = `You are an analytics engine for a coding app. 
    Analyze the user's coding activity from the last 7 days.
    Identify patterns in their performance (strengths vs weaknesses).
    Suggest a specific VIBE (Speedy, Brainy, Creative, etc.) they should focus on next week.
    Create a 3-step actionable plan.`;
  const prompt = `
    Activity Log (Last 7 Days):
    ${summary}

    Generate a Weekly Insight Report JSON.
    `;
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          weekSummary: { type: Type.STRING },
          topStrength: { type: Type.STRING },
          primaryWeakness: { type: Type.STRING },
          focusVibeRecommendation: { type: Type.STRING },
          actionPlan: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["weekSummary", "topStrength", "primaryWeakness", "focusVibeRecommendation", "actionPlan"],
      },
    },
  });
  if (!response.text) throw new Error("No text returned");
  return parseGeminiResponse<WeeklyInsight>(response.text);
}
