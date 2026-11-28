/**
 * taskRoutes.js
 *
 * Maps HTTP method + path combinations to controller functions.
 *
 * IMPORTANT – route ordering
 * ──────────────────────────
 * Static routes (/stats, /upcoming) MUST be declared before the dynamic
 * parameter route (/:id).  If /:id appeared first, Express would treat the
 * literal strings "stats" and "upcoming" as ID values and pass them to
 * getTaskById, which would return a 400 "Task ID must be a positive integer".
 */

const express = require("express");
const router  = express.Router();

const {
  getTasks,
  getStats,
  getUpcoming,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

// ── Static routes (must come before /:id) ─────────────────────────────────────
router.get("/stats",    getStats);     // GET /api/tasks/stats
router.get("/upcoming", getUpcoming);  // GET /api/tasks/upcoming

// ── Collection routes ─────────────────────────────────────────────────────────
router.get("/",    getTasks);     // GET  /api/tasks  (with optional query params)
router.post("/",   createTask);   // POST /api/tasks

// ── Single-resource routes ────────────────────────────────────────────────────
router.get("/:id",    getTaskById);  // GET    /api/tasks/:id
router.put("/:id",    updateTask);   // PUT    /api/tasks/:id
router.delete("/:id", deleteTask);   // DELETE /api/tasks/:id

module.exports = router;
