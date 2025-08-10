// src/api/foodApi.ts
import type { FoodPayload, IFood } from "@/types/type";
import axios from "axios";

// The base URL should point to your backend server
const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const getFoods = async (): Promise<IFood[]> => {
  const response = await API.get("/foods");
  return response.data;
};

export const createFood = async (foodData: FoodPayload): Promise<IFood> => {
  const response = await API.post("/foods", foodData);
  return response.data;
};

export const updateFood = async ({
  id,
  foodData,
}: {
  id: number;
  foodData: Partial<FoodPayload>;
}): Promise<IFood> => {
  const response = await API.put(`/foods/${id}`, foodData);
  return response.data;
};

export const deleteFood = async (id: number): Promise<{ message: string }> => {
  const response = await API.delete(`/foods/${id}`);
  return response.data;
};
