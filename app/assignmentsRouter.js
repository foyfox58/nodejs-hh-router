import { Router } from "express";
import { assignments as assignmentsFromFile } from "../data/assignments.js";
import { comments as commentsFromFile } from "../data/comments.js";

let assignments = [...assignmentsFromFile];
let comments = [...commentsFromFile];

const assignmentRouter = Router();

// GET ALL
assignmentRouter.get("/", (req, res) => {
  return res.json({ data: assignments });
});

// GET BY ID
assignmentRouter.get("/:id", (req, res) => {
  const assignmentId = +req.params.id;

  const assignment = assignments.find(a => a.id === assignmentId);

  if (!assignment) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  return res.json({ data: assignment });
});

// CREATE
assignmentRouter.post("/", (req, res) => {
  const newId = assignments[assignments.length - 1].id + 1;

  assignments.push({
    id: newId,
    ...req.body,
  });

  return res.json({
    message: "New assignment has been created successfully",
  });
});

// UPDATE
assignmentRouter.put("/:id", (req, res) => {
  const assignmentId = +req.params.id;

  const index = assignments.findIndex(a => a.id === assignmentId);

  if (index === -1) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  assignments[index] = {
    id: assignmentId,
    ...req.body,
  };

  return res.json({
    message: `Assignment ${assignmentId} updated`,
  });
});

// DELETE
assignmentRouter.delete("/:id", (req, res) => {
  const assignmentId = +req.params.id;

  const hasFound = assignments.some(a => a.id === assignmentId);

  if (!hasFound) {
    return res.status(404).json({
      message: `Assignment ${assignmentId} not found`,
    });
  }

  assignments = assignments.filter(a => a.id !== assignmentId);

  return res.json({
    message: `Assignment ${assignmentId} deleted`,
  });
});

// COMMENTS
assignmentRouter.get("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;

  const result = comments.filter(c => c.assignmentId === assignmentId);

  return res.json({ data: result });
});

assignmentRouter.post("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;
  const newId = comments[comments.length - 1].id + 1;

  comments.push({
    id: newId,
    assignmentId,
    ...req.body,
  });

  return res.json({
    message: `Comment added to assignment ${assignmentId}`,
  });
});

assignmentRouter.delete("/:id/comments", (req, res) => {
  const assignmentId = +req.params.id;

  comments = comments.filter(c => c.assignmentId !== assignmentId);

  return res.json({
    message: `Comments deleted for assignment ${assignmentId}`,
  });
});

export default assignmentRouter;
