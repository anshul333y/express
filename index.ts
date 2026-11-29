import express, { type Request, type Response } from "express";

const app = express();
const BIG_VALUE = 10000000000;

app.get("/", (_req: Request, res: Response) => {
  let ctr = 0;
  for (let i = 0; i < BIG_VALUE; i++) {
    ctr += 1;
  }
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
