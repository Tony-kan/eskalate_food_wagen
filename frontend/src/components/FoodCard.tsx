// src/components/FoodCard.tsx
import { useState } from "react";
import { MoreVertical, Star, Pencil, Trash2 } from "lucide-react";
import type { IFood } from "@/types/type";

interface FoodCardProps {
  food: IFood;
  onEdit: (food: IFood) => void;
  onDelete: (id: number) => void;
}

const FoodCard = ({ food, onEdit, onDelete }: FoodCardProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg group">
      <img
        src={
          food.image_url || "https://via.placeholder.com/400x250?text=No+Image"
        }
        alt={food.name}
        className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
        <div className="text-white">
          <h3 className="text-xl font-bold">{food.name}</h3>

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={
                  food.restaurant_logo_url || "https://via.placeholder.com/32"
                }
                alt={food.restaurant_name}
                className="w-8 h-8 rounded-full object-cover border-2 border-white"
              />
              <span className="font-semibold">{food.restaurant_name}</span>
            </div>
            <div className="flex items-center space-x-1 text-yellow-400">
              <Star size={18} fill="currentColor" />
              <span className="font-bold text-white">{food.rating}</span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span
              className={`px-2 py-1 text-xs font-bold rounded-full ${
                food.restaurant_status === "Open Now"
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {food.restaurant_status}
            </span>
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                onBlur={() => setTimeout(() => setMenuOpen(false), 150)}
                className="text-white hover:text-gray-300"
              >
                <MoreVertical size={20} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 bottom-6 w-28 bg-white rounded-md shadow-lg text-black text-sm z-10">
                  <button
                    onClick={() => {
                      onEdit(food);
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <Pencil size={14} /> <span>Edit</span>
                  </button>
                  <button
                    onClick={() => {
                      onDelete(food.id);
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center space-x-2 text-red-600"
                  >
                    <Trash2 size={14} /> <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
