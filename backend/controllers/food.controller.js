import { database } from "../database/connect_db.js";
import { foodTable } from "../database/models/food.model.js";
import { eq } from "drizzle-orm";

//get foods
export const getAllfoods = async (req, res) => {
  const { name } = req.query;
  try {
    let query = database.select().from(foodTable);
    if (name) {
      // Use ilike for case-insensitive search
      query = query.where(ilike(foods.name, `%${name}%`));
    }
    const rows = await query;
    res.status(200).json(rows);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching food items", error: error.message });
  }
};

export const getFoodById = async (req, res) => {
  const id = Number(req.params.id);
  try {
    const result = await database.select().from(foods).where(eq(foods.id, id)); // Use 'foods'
    if (result.length === 0) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.status(200).json(result[0]);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching food item", error: error.message });
  }
};

//search food
export const searchBoodByName = async (req, res) => {};

//get foods
export const addNewFood = async (req, res) => {
  const {
    name,
    image_url,
    rating,
    restaurant_name,
    restaurant_logo_url,
    restaurant_status,
  } = req.body;

  if (!name || !rating || !restaurant_name || !restaurant_status) {
    return res.status(400).json({
      message:
        "Fields name, rating, restaurant_name, and restaurant_status are required",
    });
  }

  try {
    const result = await database
      .insert(foodTable)
      .values({
        name,
        image_url,
        rating,
        restaurant_name,
        restaurant_logo_url,
        restaurant_status,
      })
      .returning();
    res.status(201).json(result[0]);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating food item", error: error.message });
  }
};

//update food details
export const updateFoodDetails = async (req, res) => {
  const id = Number(req.params.id);
  const {
    name,
    image_url,
    rating,
    restaurant_name,
    restaurant_logo_url,
    restaurant_status,
  } = req.body;

  try {
    const result = await database
      .update(foodTable)
      .set({
        name,
        image_url,
        rating,
        restaurant_name,
        restaurant_logo_url,
        restaurant_status,
        updated_at: new Date(),
      })
      .where(eq(foods.id, id))
      .returning();

    if (result.length === 0) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.status(200).json(result[0]);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating food item", error: error.message });
  }
};

//delete foods
export const deleteFood = async (req, res) => {
  const id = Number(req.params.id);
  try {
    const result = await database
      .delete(foodTable)
      .where(eq(foods.id, id))
      .returning();
    if (result.length === 0) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.status(200).json({ message: "Food item deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting food item", error: error.message });
  }
};
