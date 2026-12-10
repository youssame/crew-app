import { Router } from "express";
import { listShifts, addShift, completeShift, getShift, getEmployee } from "../store.js";
import { calculateShiftPay } from "../services/payCalculator.js";

export const shiftsRouter = Router();

shiftsRouter.get("/", (req, res) => {
  const shifts = listShifts().map((shift) => {
    const employee = getEmployee(shift.employeeId);
    return {
      ...shift,
      employeeName: employee ? employee.name : "Unknown",
      pay: employee ? calculateShiftPay(shift, employee) : null,
    };
  });
  res.json(shifts);
});

shiftsRouter.post("/", (req, res) => {
  const { employeeId, date, startHour, endHour } = req.body;
  if (!employeeId || !date || startHour == null || endHour == null) {
    return res.status(400).json({ error: "employeeId, date, startHour and endHour are required" });
  }
  const shift = addShift({ employeeId, date, startHour, endHour });
  res.status(201).json(shift);
});

shiftsRouter.patch("/:id/complete", (req, res) => {
  const shift = completeShift(req.params.id);
  if (!shift) return res.status(404).json({ error: "shift not found" });
  res.json(shift);
});

shiftsRouter.get("/:id", (req, res) => {
  const shift = getShift(req.params.id);
  if (!shift) return res.status(404).json({ error: "shift not found" });
  res.json(shift);
});
