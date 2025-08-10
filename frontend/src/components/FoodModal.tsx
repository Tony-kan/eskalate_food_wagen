// src/components/FoodModal.tsx
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createFood, updateFood } from "@/api/foodApi";
import type { IFood, FoodPayload } from "@/types/type";

interface FoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  foodToEdit: IFood | null;
}

const initialFormState: FoodPayload = {
  name: "",
  image_url: "",
  rating: 0,
  restaurant_name: "",
  restaurant_logo_url: "",
  restaurant_status: "Open Now",
};

const FoodModal = ({ isOpen, onClose, foodToEdit }: FoodModalProps) => {
  const [formData, setFormData] = useState<FoodPayload>(initialFormState);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (foodToEdit) {
      setFormData({
        ...foodToEdit,
        rating: parseFloat(foodToEdit.rating), // Convert string rating back to number for the form
      });
    } else {
      setFormData(initialFormState);
    }
  }, [foodToEdit, isOpen]);

  const { mutate: createMutate, isPending: isCreating } = useMutation({
    mutationFn: createFood,
    onSuccess: () => {
      toast.success("Food item created successfully!");
      queryClient.invalidateQueries({ queryKey: ["foods"] });
      onClose();
    },
    onError: (err) => toast.error(`Creation failed: ${err.message}`),
  });

  const { mutate: updateMutate, isPending: isUpdating } = useMutation({
    mutationFn: updateFood,
    onSuccess: () => {
      toast.success("Food item updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["foods"] });
      onClose();
    },
    onError: (err) => toast.error(`Update failed: ${err.message}`),
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (foodToEdit) {
      updateMutate({ id: foodToEdit.id, foodData: formData });
    } else {
      createMutate(formData);
    }
  };

  if (!isOpen) return null;
  const isPending = isCreating || isUpdating;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-amber-500">
          {foodToEdit ? "Edit Food" : "Add a Meal"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Food Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <label
              htmlFor="rating (o - 5) "
              className="block text-sm font-medium text-gray-700"
            >
              Rating
            </label>
            <input
              type="number"
              name="rating"
              id="rating"
              placeholder="Rating"
              value={formData.rating}
              onChange={handleChange}
              required
              min="0"
              max="5"
              step="0.1"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <input
              type="text"
              name="image_url"
              id="image_url"
              placeholder="Food Image URL"
              value={formData.image_url || ""}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <input
              type="text"
              name="restaurant_name"
              id="restaurant_name"
              placeholder="Restaurant Name"
              value={formData.restaurant_name}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <input
              type="text"
              name="restaurant_logo_url"
              id="restaurant_logo_url"
              placeholder="Restaurant Logo URL"
              value={formData.restaurant_logo_url || ""}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <label
              htmlFor="restaurant_status"
              className="block text-sm font-medium text-gray-700"
            >
              Restaurant Status
            </label>
            <select
              name="restaurant_status"
              id="restaurant_status"
              value={formData.restaurant_status}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            >
              <option>Open Now</option>
              <option>Closed</option>
            </select>
          </div>
          <div className="mt-6 flex justify-start space-x-4">
            <button
              type="submit"
              disabled={isPending}
              className="py-2 px-4 bg-amber-500 text-white font-bold rounded-md hover:bg-amber-600 disabled:bg-amber-300"
            >
              {isPending ? "Saving..." : "Add"}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FoodModal;
