import { Router, Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth";
import * as gemini from "../services/gemini";

const router = Router();
router.use(authMiddleware);

router.post("/generate", async (req: Request, res: Response) => {
  try {
    const { vibe, techStack, difficultyLevel, isInterviewMode, focusTopic } = req.body;
    if (!vibe?.label) {
      res.status(400).json({ error: "vibe is required" });
      return;
    }
    const result = await gemini.generateProject(
      vibe,
      Array.isArray(techStack) ? techStack : [],
      difficultyLevel || "Beginner",
      Boolean(isInterviewMode),
      focusTopic
    );
    res.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to generate project";
    console.error("POST /api/generate:", e);
    res.status(500).json({ error: message });
  }
});

router.post("/generate-job", async (req: Request, res: Response) => {
  try {
    const { jobDescription, techStack } = req.body;
    if (!jobDescription) {
      res.status(400).json({ error: "jobDescription is required" });
      return;
    }
    const result = await gemini.generateJobChallenge(
      jobDescription,
      Array.isArray(techStack) ? techStack : []
    );
    res.json(result);
  } catch (e) {
    console.error("POST /api/generate-job:", e);
    res.status(500).json({ error: "Failed to generate job challenge" });
  }
});

router.post("/review", async (req: Request, res: Response) => {
  try {
    const { projectTitle, userCode, techStack } = req.body;
    if (!projectTitle || userCode === undefined) {
      res.status(400).json({ error: "projectTitle and userCode are required" });
      return;
    }
    const result = await gemini.reviewCode(
      projectTitle,
      String(userCode),
      Array.isArray(techStack) ? techStack : []
    );
    res.json(result);
  } catch (e) {
    console.error("POST /api/review:", e);
    res.status(500).json({ error: "Failed to review code" });
  }
});

router.post("/learning-advice", async (req: Request, res: Response) => {
  try {
    const { history, techStack } = req.body;
    const result = await gemini.getLearningAdvice(
      Array.isArray(history) ? history : [],
      Array.isArray(techStack) ? techStack : []
    );
    res.json(result);
  } catch (e) {
    console.error("POST /api/learning-advice:", e);
    res.status(500).json({ error: "Failed to get learning advice" });
  }
});

router.post("/weekly-insights", async (req: Request, res: Response) => {
  try {
    const { history } = req.body;
    const result = await gemini.generateWeeklyInsights(Array.isArray(history) ? history : []);
    res.json(result);
  } catch (e) {
    console.error("POST /api/weekly-insights:", e);
    res.status(500).json({ error: "Failed to generate weekly insights" });
  }
});

export const apiRouter = router;
