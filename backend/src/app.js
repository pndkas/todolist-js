import express from "express";

const app = express();
app.use(express.json());

app.use("/todolist", (req, res) => {
  res.send("todolist");
});

export default app;
