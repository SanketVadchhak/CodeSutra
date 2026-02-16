import { Router, Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { INITIAL_STATS } from "../constants";
import { projectHistoryToProject } from "../mappers";

const prisma = new PrismaClient();
const router = Router();
const JWT_SECRET = process.env.JWT_SECRET!;
const SALT_ROUNDS = 10;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

router.post("/signup", async (req: Request, res: Response) => {
  try {
    const { email, password, username, techStack, hiddenTechStack, avatar } = req.body;
    if (!email || !password || !username) {
      res.status(400).json({ error: "Email, password, and username are required" });
      return;
    }
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: "Invalid email format" });
      return;
    }
    if (String(password).length < 6) {
      res.status(400).json({ error: "Password must be at least 6 characters" });
      return;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        username: String(username),
        techStack: Array.isArray(techStack) ? techStack : [],
        hiddenTechStack: Array.isArray(hiddenTechStack) ? hiddenTechStack : [],
        avatar: avatar || "🧑‍💻",
      },
    });

    await prisma.stats.create({
      data: {
        userId: user.id,
        streak: INITIAL_STATS.streak,
        streakRisk: INITIAL_STATS.streakRisk,
        graceTokens: INITIAL_STATS.graceTokens,
        totalCompleted: INITIAL_STATS.totalCompleted,
        xp: INITIAL_STATS.xp,
        level: INITIAL_STATS.level,
        skillIndex: INITIAL_STATS.skillIndex,
        lastCompletedDate: INITIAL_STATS.lastCompletedDate,
        weaknessProfile: INITIAL_STATS.weaknessProfile as object,
        unlockedSkills: INITIAL_STATS.unlockedSkills,
        badges: INITIAL_STATS.badges as object,
      },
    });

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      user: toProfileShape(user),
      token,
      stats: {
        ...INITIAL_STATS,
        history: [],
        badges: [],
      },
    });
  } catch (e) {
    console.error("Signup error:", e);
    res.status(500).json({ error: "Signup failed" });
  }
});

router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { stats: true },
    });
    if (!user || !user.stats) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const history = await prisma.projectHistory.findMany({
      where: { userId: user.id },
      orderBy: { timestamp: "desc" },
    });

    const stats = {
      streak: user.stats.streak,
      streakRisk: user.stats.streakRisk,
      graceTokens: user.stats.graceTokens,
      totalCompleted: user.stats.totalCompleted,
      xp: user.stats.xp,
      level: user.stats.level,
      skillIndex: user.stats.skillIndex,
      lastCompletedDate: user.stats.lastCompletedDate,
      weaknessProfile: user.stats.weaknessProfile as object,
      unlockedSkills: user.stats.unlockedSkills,
      badges: (user.stats.badges as object[]) || [],
      history: history.map((p) => projectHistoryToProject(p)),
    };

    res.json({
      user: toProfileShape(user),
      token,
      stats,
    });
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ error: "Login failed" });
  }
});

export const authRouter = router;
