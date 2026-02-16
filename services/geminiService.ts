import { GeminiProjectResponse, GeminiReviewResponse, GeminiLearningResponse, Vibe, Project, WeeklyInsight } from "../types";
import { fetchWithAuth } from "./apiService";

async function postApi<T>(path: string, body: unknown): Promise<T> {
  const res = await fetchWithAuth(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `API error: ${res.status}`);
  }
  return res.json();
}

export const generateProject = async (
  vibe: Vibe,
  techStack: string[],
  difficultyLevel: string,
  isInterviewMode: boolean = false,
  focusTopic?: string
): Promise<GeminiProjectResponse> => {
  return postApi<GeminiProjectResponse>("/api/generate", {
    vibe,
    techStack,
    difficultyLevel,
    isInterviewMode,
    focusTopic,
  });
};

export const generateJobChallenge = async (
  jobDescription: string,
  techStack: string[]
): Promise<GeminiProjectResponse> => {
  return postApi<GeminiProjectResponse>("/api/generate-job", {
    jobDescription,
    techStack,
  });
};

export const reviewCode = async (
  projectTitle: string,
  userCode: string,
  techStack: string[]
): Promise<GeminiReviewResponse> => {
  return postApi<GeminiReviewResponse>("/api/review", {
    projectTitle,
    userCode,
    techStack,
  });
};

export const getLearningAdvice = async (
  history: Project[],
  techStack: string[]
): Promise<GeminiLearningResponse> => {
  return postApi<GeminiLearningResponse>("/api/learning-advice", {
    history,
    techStack,
  });
};

export const generateWeeklyInsights = async (history: Project[]): Promise<WeeklyInsight> => {
  return postApi<WeeklyInsight>("/api/weekly-insights", { history });
};
