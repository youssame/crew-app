import { Router } from "express";
import { listEmployees } from "../store.js";

export const employeesRouter = Router();

employeesRouter.get("/", (req, res) => {
  res.json(listEmployees());
});
