import { Router } from "express";
import {
  deleteFood,
  getAllfoods,
  updateFoodDetails,
  searchBoodByName,
  addNewFood,
} from "../controllers/food.controller.js";

const foodRouter = Router();

//get food
foodRouter.get("/", getAllfoods);

//search
foodRouter.get("/:name", searchBoodByName);

//add food
foodRouter.post("/", addNewFood);

//update food details
foodRouter.put("/:id", updateFoodDetails);

//delete food
foodRouter.delete("/:id", deleteFood);

export default foodRouter;
