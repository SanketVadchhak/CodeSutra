import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authMiddleware, AuthRequest } from "../middleware/auth";
import { projectHistoryToProject, statsToResponse } from "../mappers";
import { XP_PER_LEVEL, AVAILABLE_BADGES } from "../constants";

const prisma = new PrismaClient();
const router = Router();

router.use(authMiddleware);

function toProfileShape(user: { id: string; email: string; username: string; techStack: string[]; hiddenTechStack: string[]; avatar: string }) {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    techStack: user.techStack,
    hiddenTechStack: user.hiddenTechStack,
    avatar: user.avatar,
    isAuthenticated: true,
  };
}

router.get("/profile", async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.sub;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { stats: true },
    });
    if (!user || !user.stats) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    const history = await prisma.projectHistory.findMany({
      where: { userId },
      orderBy: { timestamp: "desc" },
    });
    const profile = toProfileShape(user);
    const stats = statsToResponse(user.stats, history.map(projectHistoryToProject));
    res.json({ profile, stats });
  } catch (e) {
    console.error("GET /user/profile:", e);
    res.status(500).json({ error: "Failed to load profile" });
  }
});

router.put("/profile", async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.sub;
    const { username, techStack, hiddenTechStack, avatar } = req.body;
    const data: { username?: string; techStack?: string[]; hiddenTechStack?: string[]; avatar?: string } = {};
    if (username !== undefined) data.username = username;
    if (Array.isArray(techStack)) data.techStack = techStack;
    if (Array.isArray(hiddenTechStack)) data.hiddenTechStack = hiddenTechStack;
    if (avatar !== undefined) data.avatar = avatar;

    const user = await prisma.user.update({
      where: { id: userId },
      data,
      include: { stats: true },
    });
    if (!user.stats) {
      res.status(404).json({ error: "Stats not found" });
      return;
    }
    const history = await prisma.projectHistory.findMany({
      where: { userId },
      orderBy: { timestamp: "desc" },
    });
    res.json({
      profile: toProfileShape(user),
      stats: statsToResponse(user.stats, history.map(projectHistoryToProject)),
    });
  } catch (e) {
    console.error("PUT /user/profile:", e);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

router.get("/history", async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.sub;
    const history = await prisma.projectHistory.findMany({
      where: { userId },
      orderBy: { timestamp: "desc" },
    });
    res.json({ history: history.map(projectHistoryToProject) });
  } catch (e) {
    console.error("GET /user/history:", e);
    res.status(500).json({ error: "Failed to load history" });
  }
});

router.post("/history", async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.sub;
    const { completedProject, review } = req.body;
    if (!completedProject || !completedProject.title) {
      res.status(400).json({ error: "completedProject is required" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { stats: true },
    });
    if (!user?.stats) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    const lastDate = user.stats.lastCompletedDate;
    let newStreak = user.stats.streak;
    if (lastDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayString = yesterday.toISOString().split("T")[0];
      if (lastDate === yesterdayString) newStreak += 1;
      else if (lastDate === null || lastDate < yesterdayString) newStreak = 1;
    }

    const rating = review?.rating ?? 0;
    const baseXP = 50;
    const ratingBonus = rating * 10;
    const difficultyMultiplier =
      completedProject.difficulty === "Advanced"
        ? 1.5
        : completedProject.difficulty === "Intermediate"
          ? 1.2
          : 1;
    const xpGain = Math.round((baseXP + ratingBonus) * difficultyMultiplier);
    let newXP = user.stats.xp + xpGain;
    let newLevel = user.stats.level;
    if (newXP >= newLevel * XP_PER_LEVEL) {
      newLevel++;
    }
    const skillDrift = (rating - 5) * 2;
    const newSkillIndex = Math.max(0, user.stats.skillIndex + skillDrift);

    const weaknessProfile = (user.stats.weaknessProfile as Record<string, number>) || {};
    if (review?.weaknessDetected && typeof weaknessProfile[review.weaknessDetected] === "number") {
      weaknessProfile[review.weaknessDetected]++;
    } else if (review?.weaknessDetected) {
      weaknessProfile[review.weaknessDetected] = 1;
    }

    const badges = (user.stats.badges as { id: string }[]) || [];
    if (
      completedProject.type === "interview" &&
      rating >= 7 &&
      !badges.some((b) => b.id === "interviewer")
    ) {
      const badge = AVAILABLE_BADGES.find((b) => b.id === "interviewer");
      if (badge) {
        badges.push({ ...badge, unlockedAt: Date.now() } as { id: string; unlockedAt: number });
      }
    }

    const existing = await prisma.projectHistory.findFirst({
      where: { userId, id: completedProject.id },
    });

    const historyRecord = {
      id: existing?.id ?? completedProject.id,
      userId,
      title: completedProject.title,
      description: completedProject.description,
      difficulty: completedProject.difficulty,
      language: completedProject.language,
      starterCode: completedProject.starterCode,
      testCases: completedProject.testCases ?? [],
      hints: completedProject.hints ?? [],
      type: completedProject.type ?? "standard",
      constraints: completedProject.constraints ?? [],
      timeLimit: completedProject.timeLimit ?? null,
      completedAt: today,
      userCode: review?.improvedCode ? "Code Submitted" : null,
      rating: rating || null,
      feedback: review?.feedback ?? null,
      timestamp: BigInt(completedProject.timestamp ?? Date.now()),
    };

    await prisma.$transaction([
      existing
        ? prisma.projectHistory.update({
            where: { id: existing.id },
            data: {
              completedAt: today,
              userCode: historyRecord.userCode,
              rating: historyRecord.rating,
              feedback: historyRecord.feedback,
            },
          })
        : prisma.projectHistory.create({
            data: {
              id: completedProject.id,
              userId: historyRecord.userId,
              title: historyRecord.title,
              description: historyRecord.description,
              difficulty: historyRecord.difficulty,
              language: historyRecord.language,
              starterCode: historyRecord.starterCode,
              testCases: historyRecord.testCases,
              hints: historyRecord.hints,
              type: historyRecord.type,
              constraints: historyRecord.constraints,
              timeLimit: historyRecord.timeLimit,
              completedAt: historyRecord.completedAt,
              userCode: historyRecord.userCode,
              rating: historyRecord.rating,
              feedback: historyRecord.feedback,
              timestamp: historyRecord.timestamp,
            },
          }),
      prisma.stats.update({
        where: { userId },
        data: {
          streak: newStreak,
          streakRisk: "low",
          totalCompleted: existing ? user.stats.totalCompleted : user.stats.totalCompleted + 1,
          lastCompletedDate: today,
          xp: newXP,
          level: newLevel,
          skillIndex: newSkillIndex,
          weaknessProfile: weaknessProfile as object,
          badges: badges as object,
        },
      }),
    ]);

    const updatedStats = await prisma.stats.findUnique({ where: { userId: userId } });
    const updatedHistory = await prisma.projectHistory.findMany({
      where: { userId },
      orderBy: { timestamp: "desc" },
    });
    if (!updatedStats) {
      res.status(500).json({ error: "Stats not found after update" });
      return;
    }
    res.json({
      stats: statsToResponse(updatedStats, updatedHistory.map(projectHistoryToProject)),
      history: updatedHistory.map(projectHistoryToProject),
    });
  } catch (e) {
    console.error("POST /user/history:", e);
    res.status(500).json({ error: "Failed to save history" });
  }
});

export const userRouter = router;
