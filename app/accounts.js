import { Router } from "express";

const userRouter = Router();

userRouter.get("/", (req, res) => {
  res.send("View all accounts");
});

userRouter.get("/:id", (req, res) => {
  res.send("View an account by id");
});

userRouter.post("/", (req, res) => {
  res.send("Create an account");
});

userRouter.put("/:id", (req, res) => {
  res.send("Update an account by id");
});

userRouter.delete("/:id", (req, res) => {
  res.send("Delete an account by id");
});

export default userRouter;
