import { Router } from "express";
import {
  deleteFood,
  getAllfoods,
  updateFoodDetails,
  searchBoodByName,
} from "../controllers/food.controller";

// import {}

const foodRouter = Router();

//get food
foodRouter.get("/foods");

//search
foodRouter.get("foods/:id", searchBoodByName);

//add food
foodRouter.post("/foods", getAllfoods);

foodRouter.put("/foods:/:id", updateFoodDetails);

foodRouter.delete("/foods/:id", deleteFood);

export default foodRouter;
