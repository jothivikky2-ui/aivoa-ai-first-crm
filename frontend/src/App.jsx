import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    hcp_name: "",
    interaction_type: "Doctor Visit",
    interaction_date: "",
    interaction_time: "",
    attendees: "",
    topics_discussed: "",
    materials_shared: "",
    samples_distributed: "",
    sentiment: "Positive",
    outcomes: "",
    follow_up: "",
  });

  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [interactions, setInteractions] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadInteractions();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loadInteractions = async () => {
    try {
      const res = await API.get("/interactions/");
      setInteractions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const saveInteraction = async () => {
    console.log(formData);
    if (
  !formData.hcp_name ||
  !formData.interaction_date ||
  !formData.interaction_time ||
  !formData.attendees
) {
  alert("Please fill all required fields.");
  return;
}
    try {
      if (editingId) {
    await API.put(`/interactions/${editingId}`, formData);
    alert("Interaction Updated Successfully!");
    setEditingId(null);
} else {
    await API.post("/interactions/", formData);
    alert("Interaction Saved Successfully!");
}

      loadInteractions();

      setFormData({
        hcp_name: "",
        interaction_type: "Doctor Visit",
        interaction_date: "",
        interaction_time: "",
        attendees: "",
        topics_discussed: "",
        materials_shared: "",
        samples_distributed: "",
        sentiment: "Positive",
        outcomes: "",
        follow_up: "",
      });

    } catch (err) {
  console.log(err);
  console.log(err.response);

  if (err.response) {
    alert(JSON.stringify(err.response.data, null, 2));
  } else {
    alert(err.message);
  }
}
  };

  const askAI = async () => {
    if (!aiPrompt.trim()) {
      alert("Please enter interaction details.");
      return;
    }

    try {
      const res = await API.post("/interactions/ask-ai", {
        prompt: aiPrompt,
      });

      if (res.data.response) {
        setAiResponse(res.data.response);
      } else if (res.data.answer) {
        setAiResponse(res.data.answer);
      }

    } catch (err) {
      console.log(err);
      alert("AI Error");
    }
  };
const handleDelete = async(id)=>{

if(!window.confirm("Delete this interaction?")){

return;

}

await API.delete(`/interactions/${id}`);

loadInteractions();

}
  const handleSearch = async () => {
    try {
      if (!searchKeyword.trim()) {
        loadInteractions();
        return;
      }

      const res = await API.get(
        `/interactions/search/${searchKeyword}`
      );

      setInteractions(res.data);

    } catch (err) {
      console.log(err);
      alert("Search Failed");
    }
  };
    return (
   <div className="container">

  <div className="header">
    <span className="hospital-icon">🏥</span>

    <div>
      <h1>AI-First CRM</h1>
      <p>Healthcare Professionals Interaction Management System</p>
    </div>
  </div>

  <div className="dashboard">

    <div className="card">
      <h3>📋 Total</h3>
      <h1>{interactions.length}</h1>
    </div>

    <div className="card">
      <h3>😊 Positive</h3>
      <h1>{interactions.filter(i => i.sentiment === "Positive").length}</h1>
    </div>

    <div className="card">
      <h3>😐 Neutral</h3>
      <h1>{interactions.filter(i => i.sentiment === "Neutral").length}</h1>
    </div>

    <div className="card">
      <h3>⚠️ Negative</h3>
      <h1>{interactions.filter(i => i.sentiment === "Negative").length}</h1>
    </div>
    </div>

      <div className="main">

        {/* Left Form */}
        <div className="form-section">
<h2>🩺 Record Doctor Interaction</h2>
          <input
            type="text"
            name="hcp_name"
            placeholder="HCP Name"
            value={formData.hcp_name}
            onChange={handleChange}
          />

          <select
            name="interaction_type"
            value={formData.interaction_type}
            onChange={handleChange}
          >
            <option>Doctor Visit</option>
            <option>Meeting</option>
            <option>Call</option>
          </select>

          <input
            type="date"
            name="interaction_date"
            value={formData.interaction_date}
            onChange={handleChange}
          />

          <input
            type="time"
            name="interaction_time"
            value={formData.interaction_time}
            onChange={handleChange}
          />

          <input
            type="text"
            name="attendees"
            placeholder="Attendees"
            value={formData.attendees}
            onChange={handleChange}
          />

          <textarea
            name="topics_discussed"
            placeholder="Topics Discussed"
            value={formData.topics_discussed}
            onChange={handleChange}
          />

          <input
            type="text"
            name="materials_shared"
            placeholder="Materials Shared"
            value={formData.materials_shared}
            onChange={handleChange}
          />

          <input
            type="text"
            name="samples_distributed"
            placeholder="Samples Distributed"
            value={formData.samples_distributed}
            onChange={handleChange}
          />

          <select
            name="sentiment"
            value={formData.sentiment}
            onChange={handleChange}
          >
            <option>Positive</option>
            <option>Neutral</option>
            <option>Negative</option>
          </select>

          <textarea
            name="outcomes"
            placeholder="Outcomes"
            value={formData.outcomes}
            onChange={handleChange}
          />

          <textarea
            name="follow_up"
            placeholder="Follow Up"
            value={formData.follow_up}
            onChange={handleChange}
          />

     <button onClick={saveInteraction}>
  {editingId ? "✏️ Update Interaction" : "💾 Save Interaction"}
</button>
        </div>

        {/* AI Assistant */}
        <div className="chat-section">
         <h2>🤖 AI Medical Assistant</h2>

          <textarea
            rows="12"
            placeholder="Describe interaction here..."
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
          />
<button onClick={askAI}>
  🤖 Generate AI Summary
</button>
          {aiResponse && (
            <div className="ai-result">
              <h3>🤖 AI Analysis</h3>
              <pre>{aiResponse}</pre>
              setAiPrompt("");
            </div>
          )}
        </div>

      </div>

      <hr />

<h2 className="table-title">
  📋 Healthcare Interaction Records
</h2>

<div className="search-bar">
  <input
    type="text"
    placeholder="Search HCP..."
    value={searchKeyword}
    onChange={(e) => setSearchKeyword(e.target.value)}
  />

 <button onClick={handleSearch}>
  🔍 Search
</button>
</div>

<table border="1" cellPadding="10" width="100%">
  <thead>
    <tr>
      <th>Actions</th>
      <th>ID</th>
      <th>HCP Name</th>
      <th>Type</th>
      <th>Date</th>
      <th>Time</th>
      <th>Attendees</th>
      <th>Sentiment</th>
    </tr>
  </thead>

  <tbody>

    {interactions.length === 0 ? (

      <tr>
        <td colSpan="8">
          No Interaction Found
        </td>
      </tr>

    ) : (

      interactions.map((item) => (

        <tr key={item.id}>

          <td>
            <button
              onClick={() => {
                setEditingId(item.id);

                setFormData({
                  hcp_name: item.hcp_name,
                  interaction_type: item.interaction_type,
                  interaction_date: item.interaction_date,
                  interaction_time: item.interaction_time,
                  attendees: item.attendees,
                  topics_discussed: item.topics_discussed,
                  materials_shared: item.materials_shared,
                  samples_distributed: item.samples_distributed,
                  sentiment: item.sentiment,
                  outcomes: item.outcomes,
                  follow_up: item.follow_up,
                });
              }}
            >
             ✏️ Edit
            </button>
            <button
              onClick={() => handleDelete(item.id)}
            >
              🗑️ Delete
            </button>

          </td>

          <td>{item.id}</td>
          <td>{item.hcp_name}</td>
          <td>{item.interaction_type}</td>
          <td>{item.interaction_date}</td>
          <td>{item.interaction_time}</td>
          <td>{item.attendees}</td>
          <td>
  <span
    className={
      item.sentiment === "Positive"
        ? "positive"
        : item.sentiment === "Neutral"
        ? "neutral"
        : "negative"
    }
  >
    {item.sentiment}
  </span>
</td>

        </tr>

      ))

    )}

  </tbody>

</table>
<footer
  style={{
    textAlign: "center",
    marginTop: "30px",
    color: "gray",
  }}
>
  Developed by <b>Jothi Basu</b> | AIVOA Assignment © 2026
</footer>

</div>

);
}

export default App;