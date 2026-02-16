import "dotenv/config";
import { setGlobalDispatcher, Agent } from "undici";

setGlobalDispatcher(new Agent({
  connect: { timeout: 120000 },
  headersTimeout: 120000,
  bodyTimeout: 120000,
}));

import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth";
import { userRouter } from "./routes/user";
import { apiRouter } from "./routes/api";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "2mb" }));

app.use("/auth", authRouter);
app.use("/user", userRouter);
app.use("/api", apiRouter);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`CodeSutra server listening on http://localhost:${PORT}`);
});
