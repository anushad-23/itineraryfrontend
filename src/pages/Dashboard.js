import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/axios";
import "./AddActivity.css"; // create this CSS file (provided below)

function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    start_time: "",
    end_time: "",
    day: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchMockTrips();
  }, []);

  // ✅ Fetch all trips
  /*const fetchTrips = async () => {
    try {
      const response = await API.get("/api/trips/");
      const tripList = response.data.results || response.data;
      setTrips(Array.isArray(tripList) ? tripList : []);
    } catch (error) {
      console.error("Error fetching trips:", error);
      setTrips([]);
    } finally {
      setLoading(false);
    }
  };*/
  const fetchMockTrips = () => {
    const mockTrips = [
      {
        id: 1,
        title: "Hyderabad Trip",
        destination: "Hyderabad",
        start_date: "2025-11-09",
        end_date: "2025-11-11",
        budget: "20000.00",
        duration: 3,
        activities: [
          {
            day: 1,
            list: [
              { icon: "🏛", name: "Salar Jung Museum", start_time: "10:00", end_time: "12:00" },
              { icon: "🏰", name: "Chowmahalla Palace", start_time: "12:30", end_time: "2:00" },
              { icon: "🛍", name: "Laad Bazaar", start_time: "4:00", end_time: "6:00" },
            ],
          },
          {
            day: 2,
            list: [
              { icon: "🕌", name: "Charminar", start_time: "10:00", end_time: "11:30" },
              { icon: "🎭", name: "Shilparamam Crafts Village", start_time: "2:00", end_time: "5:00" },
            ],
          },
          {
            day: 3,
            list: [
              { icon: "🔬", name: "Birla Science Museum", start_time: "10:00", end_time: "12:00" },
              { icon: "🌆", name: "Necklace Road", start_time: "5:00", end_time: "7:00" },
            ],
          },
        ],
      },
    ];

    setTrips(mockTrips);
    setLoading(false);
  };

  // ✅ Delete trip
  const handleDelete = async (tripId, title) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );
    if (!confirmDelete) return;

    try {
      await API.delete(`/api/trips/${tripId}/`);
      setTrips((prevTrips) => prevTrips.filter((t) => t.id !== tripId));
      alert("Trip deleted successfully!");
    } catch (error) {
      console.error("Error deleting trip:", error);
      alert("Failed to delete trip. Please try again.");
    }
  };

  // ✅ Edit trip
  const handleEdit = (tripId) => {
    navigate(`/edit-itinerary/${tripId}`);
  };

  // ✅ View trip itinerary
  const handleView = (tripId) => {
    navigate(`/itinerary/${tripId}`);
  };

  // ✅ Open Add Activity Modal
  const handleAddActivity = (trip) => {
    setSelectedTrip(trip);
    setShowModal(true);
  };

  // ✅ Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Submit Activity Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/activities/", {
        ...form,
        trip: selectedTrip.id,
      });

      alert("✅ Activity added successfully!");
      setShowModal(false);
      setForm({
        name: "",
        description: "",
        start_time: "",
        end_time: "",
        day: "",
      });
    } catch (error) {
      console.error("Error adding activity:", error);
      alert("❌ Failed to add activity.");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center", minHeight: "100vh" }}>
        <p>Loading your trips...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#f5f0ff", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "purple" }}>My Dashboard</h1>

      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <button
          style={{
            background: "linear-gradient(90deg, #8b5cf6, #7c3aed)",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
            transition: "0.3s",
          }}
          onClick={() => navigate("/create-trip")}
          onMouseOver={(e) => (e.target.style.opacity = 0.9)}
          onMouseOut={(e) => (e.target.style.opacity = 1)}
        >
          + Create New Trip
        </button>
      </div>

      {trips.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>No trips yet. Create your first trip to get started!</p>
        </div>
      ) : (
        trips.map((trip) => (
          <div
            key={trip.id}
            style={{
              background: "white",
              padding: "20px",
              margin: "15px 0",
              borderRadius: "10px",
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 5px 12px rgba(0,0,0,0.2)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,0.1)")
            }
          >
            <div
              onClick={() => handleView(trip.id)}
              style={{ cursor: "pointer" }}
            >
              <h2 style={{ color: "purple", marginBottom: "10px" }}>
                {trip.title}
              </h2>
              <p>
                <strong>📍 Destination:</strong> {trip.destination}
              </p>
              <p>
                <strong>🗓 Dates:</strong> {trip.start_date} → {trip.end_date}
              </p>
              <p>
                <strong>💰 Budget:</strong> ₹{trip.budget}
              </p>
              <p>
                <strong>⏱ Duration:</strong> {trip.duration} days
              </p>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <button
                onClick={() => handleAddActivity(trip)}
                style={{
                  backgroundColor: "#8b5cf6",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                ➕ Add Activities
              </button>

              <button
                onClick={() => handleEdit(trip.id)}
                style={{
                  backgroundColor: "#22c55e",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDelete(trip.id, trip.title)}
                style={{
                  backgroundColor: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))
      )}

      {/* ✅ Add Activity Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h2>Add Activity to {selectedTrip?.title}</h2>

            <form onSubmit={handleSubmit} className="activity-form">
              <label>Activity Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
              ></textarea>

              <label>Start Time</label>
              <input
                type="time"
                name="start_time"
                value={form.start_time}
                onChange={handleChange}
              />

              <label>End Time</label>
              <input
                type="time"
                name="end_time"
                value={form.end_time}
                onChange={handleChange}
              />

              <label>Day</label>
              <input
                type="number"
                name="day"
                value={form.day}
                onChange={handleChange}
                placeholder="e.g., 1"
              />

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
