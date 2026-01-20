import express from "express";
import motorcycleRouter from "./src/router/motorcycle.js";

const app = express();

app.use(express.json());

app.use(motorcycleRouter);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
