import { useState, useEffect } from "react"

function App() {
  const [events, setEvents] = useState([])
  const [searchText, setSearchText] = useState("")
  const [registered, setRegistered] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.slice(0, 20).map((post) => ({
          id: post.id,
          title: post.title,
          date: `2025-0${(post.id % 9) + 1}-${(post.id % 28) + 1}`,
          location: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Pune"][post.id % 5],
        }))
        setEvents(mapped)
        setLoading(false)
      })
  }, [])

  const handleRegister = (id) => {
    setRegistered((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    )
  }

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchText.toLowerCase())
  )

  if (loading) return <h2>Loading events...</h2>

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>NGO Event Explorer</h1>
      <p>Total Registered: {registered.length}</p>

      <input
        type="text"
        placeholder="Search events..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
      />
  
      {filteredEvents.length === 0 && <p>No events found.</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              width: "250px",
            }}
          >
            <h3 style={{ textTransform: "capitalize" }}>{event.title}</h3>
            <p>📅 {event.date}</p>
            <p>📍 {event.location}</p>
            <button
              onClick={() => handleRegister(event.id)}
              style={{
                padding: "8px 16px",
                backgroundColor: registered.includes(event.id) ? "green" : "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {registered.includes(event.id) ? "Registered ✅" : "Register"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App