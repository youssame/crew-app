import express from "express";
import cors from "cors";
import { employeesRouter } from "./routes/employees.js";
import { shiftsRouter } from "./routes/shifts.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (req, res) => res.json({ ok: true }));
  app.use("/api/employees", employeesRouter);
  app.use("/api/shifts", shiftsRouter);

  return app;
}
