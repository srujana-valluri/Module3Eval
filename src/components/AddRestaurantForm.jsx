 import { useState } from "react";
import { getData, setData } from "../utils/localStorage";

const IMAGE_URL =
  "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg";

export default function AddRestaurantForm({ refreshData }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("Rajasthani");
  const [parkingLot, setParkingLot] = useState("true");

  const handleAdd = () => {
    if (!name || !address) {
      alert("All fields required");
      return;
    }

    const newRestaurant = {
      restaurantID: Date.now(),
      restaurantName: name,
      address,
      type,
      parkingLot: parkingLot === "true",
      image: IMAGE_URL
    };

    const data = getData();
    setData([...data, newRestaurant]);

    setName("");
    setAddress("");
    setType("Rajasthani");
    setParkingLot("true");

    refreshData();
    alert("Restaurant added");
  };

  return (
    <div>
      <h3>Add Restaurant</h3>
      <input
        placeholder="Restaurant Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <select value={parkingLot} onChange={e => setParkingLot(e.target.value)}>
        <option value="true">Parking Yes</option>
        <option value="false">Parking No</option>
      </select>

      <button onClick={handleAdd}>Add Restaurant</button>
    </div>
  );
}
