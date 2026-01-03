 import { useEffect, useState } from "react";
import AddRestaurantForm from "../components/AddRestaurantForm";
import RestaurantCard from "../components/RestaurantCard";
import { getData, setData } from "../utils/localStorage";

export default function AdminDashboard() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    setRestaurants(getData());
  }, []);

  const refreshData = () => {
    setRestaurants(getData());
  };

  const deleteRestaurant = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    const updated = restaurants.filter(r => r.restaurantID !== id);
    setData(updated);
    setRestaurants(updated);
    alert("Deleted successfully");
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* LEFT SIDEBAR */}
      <AddRestaurantForm refreshData={refreshData} />

      {/* RIGHT CONTENT */}
      <div>
        <h2>Admin Dashboard</h2>

        {restaurants.length === 0 && <p>No restaurants added</p>}

        {restaurants.map(r => (
          <RestaurantCard
            key={r.restaurantID}
            restaurant={r}
            onDelete={deleteRestaurant}
          />
        ))}
      </div>
    </div>
  );
}
