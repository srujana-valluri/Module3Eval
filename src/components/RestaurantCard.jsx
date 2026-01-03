 import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RestaurantCard = ({ restaurant, onDelete, onEdit }) => {
  const { role } = useContext(AuthContext);

  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <img
        src={restaurant.image}
        alt={restaurant.restaurantName}
        width="150"
      />
      <h3>{restaurant.restaurantName}</h3>
      <p>{restaurant.address}</p>
      <p>{restaurant.type}</p>
      <p>Parking: {restaurant.parkingLot ? "Yes" : "No"}</p>

      {role === "admin" && (
        <>
          <button onClick={() => onEdit(restaurant.restaurantID)}>Update</button>
          <button onClick={() => onDelete(restaurant.restaurantID)}>
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default RestaurantCard;
