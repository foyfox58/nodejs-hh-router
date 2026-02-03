import express from "express";
import bodyParser from "body-parser";
// import { assignments as assignmentsFromFile } from "./data/assignments.js";
// import { comments as commentsFromFile } from "./data/comments.js";
import assignmentRouter from "./router/assignmentRouter.js";
import accountRouter from "./router/accountRouter.js";

// let assignments = [...assignmentsFromFile];
// let comments = [...commentsFromFile];

const app = express();
const port = 4000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});

app.use("/assignments", assignmentRouter);
app.use("/accounts", accountRouter);

app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
