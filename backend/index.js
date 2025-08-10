// backend/inventory-service/index.js

//Todo: add api versioning & bumping up package.json versions

import express from "express";
import initDb from "./database/init_db.js";
import cors from "cors";
import { PORT } from "./config/env.js";
import foodRouter from "./routes/food.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/foods", foodRouter);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Food Service API is running!" });
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Food  Api running on ${PORT}`);
  });
});
