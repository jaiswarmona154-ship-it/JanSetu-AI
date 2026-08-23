import { useState } from "react";
import { indiaRequests } from "./data";
import "./App.css";
import MapView from "./MapView";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [problem, setProblem] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("English");
  const [requests, setRequests] = useState([]);

  const highPriority = requests.filter((r) =>
    r.analysis.toLowerCase().includes("high")
  ).length;

  const mediumPriority = requests.filter((r) =>
    r.analysis.toLowerCase().includes("medium")
  ).length;

  const lowPriority = requests.filter((r) =>
    r.analysis.toLowerCase().includes("low")
  ).length;

  const analyzeProblem = async () => {
    if (!problem.trim()) {
      alert("Please describe your problem.");
      return;

    }

    setLoading(true);
    setAnalysis("");

    try {
      const response = await fetch("https://jansetu-ai-backend-brwz.onrender.com/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          problem,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI analysis failed");
      }

      setAnalysis(data.analysis);

      // Save the new citizen request
      setRequests((prev) => [
        ...prev,
        {
          problem,
          analysis: data.analysis,
          language,
        },
      ]);
    } catch (error) {
      console.error(error);
      setAnalysis("AI analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang =
      language === "Hindi"
        ? "hi-IN"
        : language === "Marathi"
        ? "mr-IN"
        : "en-IN";

    recognition.onresult = (event) => {
      setProblem(event.results[0][0].transcript);
    };

    recognition.onerror = (event) => {
      console.error("Voice error:", event.error);
      alert("Voice input error: " + event.error);
    };

    recognition.start();
    
  };
const hotspots = indiaRequests
  .filter((request) => request.priority >= 80)
  .sort((a, b) => b.priority - a.priority);
  const recentRequests = [...requests].reverse();
  return (
    <div className ="App">
      <header className="header">
            <h1>🇮🇳 JanSetu AI</h1>
            <p>✨ AI-Powered Citizen Development Platform</p>
  
       </header>
      <hr />

      <h2>📊 Development Overview</h2>

      <div className="language-section">
  <span>🌐 Language:</span>

  <button
    className={language === "English" ? "language-btn active" : "language-btn"}
    onClick={() => setLanguage("English")}
  >
    🇬🇧 English
  </button>

  <button
    className={language === "Hindi" ? "language-btn active" : "language-btn"}
    onClick={() => setLanguage("Hindi")}
  >
    🇮🇳 हिंदी
  </button>

  <button
    className={language === "Marathi" ? "language-btn active" : "language-btn"}
    onClick={() => setLanguage("Marathi")}
  >
    🇮🇳 मराठी
  </button>
</div>

      <div className="cards">
  <div className="card">
    <h3>📋 Citizen Requests</h3>
    <h2>{requests.length}</h2>
  </div>

  <div className="card">
    <h3>🔴 High Priority</h3>
    <h2>{highPriority}</h2>
  </div>

  <div className="card">
    <h3>🟠 Medium Priority</h3>
    <h2>{mediumPriority}</h2>
  </div>

  <div className="card">
    <h3>🟢 Low Priority</h3>
    <h2>{lowPriority}</h2>
  </div>
</div>
      <h2>🇮🇳 India Development Demand</h2>

<table className="dashboard-table">
  
  <thead>
    <tr>
      <th>State</th>
      <th>District</th>
      <th>Category</th>
      <th>Urgency</th>
      <th>Priority</th>
    </tr>
  </thead>

  <tbody>
    {indiaRequests.map((request) => (
      <tr key={request.id}>
        <td>{request.state}</td>
        <td>{request.district}</td>
        <td>{request.category}</td>
        <td>{request.urgency}</td>
        <td>{request.priority}/100</td>
      </tr>
    ))}
  </tbody>
</table>
<h2>🗺️ India Development Hotspots</h2>

<div className="map-container">
  <MapView requests={indiaRequests} />
</div>

<h2>🔥 High-Demand Hotspots</h2>

{hotspots.map((spot) => (
  
    <div key={spot.id} className="hotspot">
    <strong>
      🔴 {spot.state} — {spot.district}
    </strong>

    <p>
      {spot.category} | {spot.urgency} | Priority: {spot.priority}/100
    </p>
  </div>
))}
     <h2>📋 Recent Citizen Requests</h2>

{recentRequests.length === 0 ? (
  <div className="empty-requests">
    <p>📭 No citizen requests submitted yet.</p>
    <p>Submit a problem to see it here.</p>
  </div>
) : (
  recentRequests.slice(0, 5).map((request, index) => (
    <div className="request-card" key={index}>
      <h3>🧑 Citizen Request</h3>

      <p className="request-problem">
        {request.problem}
      </p>

      <div className="request-language">
        🌐 {request.language}
      </div>

      <div className="request-analysis">
        <strong>✨ AI Analysis</strong>
        <pre>{request.analysis}</pre>
      </div>
    </div>
  ))
)}

      <hr/>

      {!showForm ? (
        <button onClick={() => setShowForm(true)}>
          Submit a Development Request
        </button>
      ) : (
              <div className="request-form">
         <h2>📝 Submit Your Problem</h2>
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Example: Our village has no proper drinking water..."
            rows="6"
            cols="50"
          />

          <br />
          <br />

          <button
             className="voice-button"
           onClick={startVoiceInput}
                 >
             🎤 Speak Your Problem
            </button>

          <button
       className="ai-button"
       onClick={analyzeProblem}
      disabled={loading}
              >
         {loading ? "✨ AI Analyzing..." : "✨ Analyze with AI"}
        </button>

          <button
        className="back-button"
        onClick={() => setShowForm(false)}
              >
            ← Back
           </button>

            {analysis && (
              <div className="ai-result">
              <h2>✨ JanSetu AI Analysis</h2>
              <pre>{analysis}</pre>
          </div>
             )}
        </div>
      )}
    </div>
  );
}

export default App;