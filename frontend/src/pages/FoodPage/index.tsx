// src/pages/FoodPage.tsx
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Bike, ShoppingBag, Search } from "lucide-react";

import Header from "@/components/common/Header";
import Footer from "@/components/Footer";
import FoodCard from "@/components/FoodCard";
import FoodModal from "@/components/FoodModal";

import { getFoods, deleteFood } from "@/api/foodApi";
import type { IFood } from "@/types/type";

const ITEMS_PER_PAGE = 8;

const FoodPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState<IFood | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const queryClient = useQueryClient();

  // --- Queries ---
  const {
    data: foods = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["foods"],
    queryFn: getFoods,
  });

  // --- Mutations ---
  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteFood,
    onSuccess: () => {
      toast.success("Food item deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["foods"] });
    },
    onError: (err) => toast.error(`Deletion failed: ${err.message}`),
  });

  // --- Handlers ---
  const handleAddClick = () => {
    setEditingFood(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (food: IFood) => {
    setEditingFood(food);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteMutate(id);
    }
  };

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + ITEMS_PER_PAGE);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header onAddFoodClick={handleAddClick} />
      <main className="flex-grow">
        {/* Banner Section */}

        <section className="bg-amber-500">
          <div className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column: Content */}
            <div className="text-left">
              <h1 className="text-start text-white text-2xl md:text-3xl font-extrabold">
                Are you starving ?
              </h1>
              <p className=" text-start mt-2 text-xs text-gray-100">
                Within a few clicks, find meals that are accessible near you.
              </p>

              <div className="mt-8 bg-white p-5 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2 mb-4">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-amber-500 font-semibold rounded-md">
                    <Bike size={20} className="text-amber-500" />
                    <span>Delivery</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 text-gray-500 font-semibold rounded-md hover:bg-gray-100">
                    <ShoppingBag size={20} />
                    <span>Pickup</span>
                  </button>
                </div>

                <div className="relative flex items-center">
                  <Search className="absolute left-3 w-5 h-5 text-amber-500" />
                  <input
                    type="text"
                    placeholder="What would you like to eat today?"
                    className="w-full p-3 pl-10 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                  <button className="flex items-center text-center px-1 bg-red-400 text-white font-semibold rounded-md">
                    <Search size={20} className="text-white" />
                    <h1 className="text-sm h-12 w-18 text-center py-4">
                      Find Meal
                    </h1>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Image */}
            {/* Hidden on small screens (md:block) and visible on medium screens and up */}
            <div className="hidden md:block">
              <img
                src="/landing_img.png" // In Vite, files in the /public folder are accessed from the root
                alt="Delicious food on a plate"
                className="w-40 ml-36 h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* Featured Meals Section */}
        <section className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured Meals
          </h2>
          {isLoading && <p className="text-center">Loading meals...</p>}
          {error && (
            <p className="text-center text-red-500">Error: {error.message}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {foods.slice(0, visibleCount).map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>

          {visibleCount < foods.length && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMore}
                className="bg-gray-800 text-white font-bold py-3 px-8 rounded-md hover:bg-gray-900 transition-colors"
              >
                Load More
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      <FoodModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        foodToEdit={editingFood}
      />
    </div>
  );
};

export default FoodPage;
