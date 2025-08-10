// src/types/index.ts
export interface IFood {
  id: number;
  name: string;
  image_url: string | null;
  rating: string;
  restaurant_name: string;
  restaurant_logo_url: string | null;
  restaurant_status: "Open Now" | "Closed";
  created_at: string;
  updated_at: string;
}

// Type for the payload when creating/updating food
// Omit 'id', 'created_at', and 'updated_at' as they are handled by the backend
export type FoodPayload = Omit<
  IFood,
  "id" | "created_at" | "updated_at" | "rating"
> & {
  rating: number; // Send rating as a number
};
