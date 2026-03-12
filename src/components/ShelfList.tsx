import { useEffect, useState } from "react";
import axios from "axios";
import "./ShelfList.css";

interface Shelf {
  id: number;
  shelfCode: string;
  shelfName: string;
  zoneType: string;
  capacity: number;
}

function ShelfList() {
  const [shelves, setShelves] = useState<Shelf[]>([]);

  useEffect(() => {
    fetchShelves();
  }, []);

  const fetchShelves = async () => {
    try {
      const response = await axios.get("https://localhost:5001/api/shelf"); // Backend endpoint
      setShelves(response.data);
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="shelf-wrapper">
      <h2>Smart Shelf List</h2>

      {/* Desktop Table */}
      <div className="table-container">
        <table className="shelf-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Code</th>
              <th>Name</th>
              <th>Zone</th>
              <th>Capacity</th>
            </tr>
          </thead>
          <tbody>
            {shelves.map((shelf) => (
              <tr key={shelf.id}>
                <td data-label="ID">{shelf.id}</td>
                <td data-label="Code">{shelf.shelfCode}</td>
                <td data-label="Name">{shelf.shelfName}</td>
                <td data-label="Zone">{shelf.zoneType}</td>
                <td data-label="Capacity">{shelf.capacity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card */}
      <div className="card-container">
        {shelves.map((shelf) => (
          <div key={shelf.id} className="shelf-card">
            <h3>{shelf.shelfName}</h3>
            <p><strong>ID:</strong> {shelf.id}</p>
            <p><strong>Code:</strong> {shelf.shelfCode}</p>
            <p><strong>Zone:</strong> {shelf.zoneType}</p>
            <p><strong>Capacity:</strong> {shelf.capacity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShelfList;