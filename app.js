import express from "express";
import bodyParser from "body-parser";

import assignmentRouter from "./app/assignmentsRouter.js";
import userRouter from "./app/accounts.js";



const app = express();
const port = 4001;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});

app.use("/assignments", assignmentRouter);

app.use("/users", userRouter);

app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
