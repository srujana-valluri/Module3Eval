 import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UpdateRestaurant = ({ restaurants, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurantData, setRestaurantData] = useState({
    name: "",
    cuisine: "",
    location: "",
    image: "",
  });

  useEffect(() => {
    const restaurant = restaurants.find((r) => r.id === id);
    if (restaurant) {
      setRestaurantData(restaurant);
    }
  }, [id, restaurants]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRestaurantData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to update this restaurant?")) {
      onUpdate(id, restaurantData);
      navigate("/"); // redirect to home after update
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow-md">
      <h1 className="text-2xl font-bold mb-4">Update Restaurant</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="name"
          value={restaurantData.name}
          onChange={handleChange}
          placeholder="Restaurant Name"
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          name="cuisine"
          value={restaurantData.cuisine}
          onChange={handleChange}
          placeholder="Cuisine"
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          name="location"
          value={restaurantData.location}
          onChange={handleChange}
          placeholder="Location"
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          name="image"
          value={restaurantData.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="border px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-3 py-2 rounded hover:bg-green-600"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateRestaurant;
