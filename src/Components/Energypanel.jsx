import { useState } from "react";
import API from "../Services/api"; // Import our axios instance

export default function EnergyPanel() {
  // State to store API response data
  const [data, setData] = useState(null);

  // State to manage loading indicator
  const [loading, setLoading] = useState(false);

  // Function to fetch energy data from backend (GET request)
  const fetchEnergy = async () => {
    setLoading(true); // Show loading spinner
    try {
      const response = await API.get("/energy"); // Call GET /energy
      setData(response.data); // Store response data
    } catch (error) {
      console.error("Error fetching energy:", error);
      setData("Error fetching data"); // Handle errors
    }
    setLoading(false); // Hide loading spinner
  };

  // Function to simulate energy data (POST request)
  const simulateEnergy = async () => {
    setLoading(true); // Show loading spinner
    try {
      const response = await API.post("/energy/simulate"); // Call POST /energy/simulate
      setData(response.data); // Store response data
    } catch (error) {
      console.error("Error simulating energy:", error);
      setData("Error simulating data"); // Handle errors
    }
    setLoading(false); // Hide loading spinner
  };

  return (
    <div className="energy-panel">
      <h2>Energy Consumption Panel</h2>

      {/* Buttons to trigger API calls */}
      <button onClick={fetchEnergy}>Get Energy Data</button>
      <button onClick={simulateEnergy}>Simulate Energy</button>

      {/* Display loading or data */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <pre>{JSON.stringify(data, null, 2)}</pre> // Pretty print JSON data
      )}
    </div>
  );
}