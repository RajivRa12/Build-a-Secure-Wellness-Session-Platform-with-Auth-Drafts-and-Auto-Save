import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getPublicSessions,
  getMySessions,
  getMySession,
  saveDraft,
  publishSession,
  deleteSession,
  getSessionAnalytics
} from "./routes/sessions";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Wellness Session API routes
  app.get("/api/sessions", getPublicSessions);
  app.get("/api/my-sessions", getMySessions);
  app.get("/api/my-sessions/:id", getMySession);
  app.post("/api/my-sessions/save-draft", saveDraft);
  app.post("/api/my-sessions/publish", publishSession);
  app.delete("/api/my-sessions/:id", deleteSession);
  app.get("/api/sessions/analytics", getSessionAnalytics);

  return app;
}
