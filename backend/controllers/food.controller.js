import { database } from "../database/connect_db";
import { foodTable } from "../database/models/food.model";
import { eq } from "drizzle-orm";

//get foods
export const getAllfoods = async (req, res) => {};

//search food
export const searchBoodByName = async (req, res) => {};

//get foods
export const addNewFood = async (req, res) => {};

//update food details
export const updateFoodDetails = async (req, res) => {};

//delete foods
export const deleteFood = async (req, res) => {};
