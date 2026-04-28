import React, { useState } from "react";
import axios from "axios";

// 📊 CHART IMPORTS
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

// REGISTER CHART
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [userId, setUserId] = useState("");
  const [action, setAction] = useState("");
  const [habits, setHabits] = useState([]);
  const [totalPoints, setTotalPoints] = useState(0);
  // 🌙 ADD HERE 👇
  const [darkMode, setDarkMode] = useState(false);

  // 🔐 LOGIN STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  // 🏆 LEADERBOARD STATE
  const [leaderboard, setLeaderboard] = useState([]);

  // 🔐 LOGIN
  const login = async () => {

  // ✅ VALIDATION
  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password
    });

    setUserId(res.data.userId);
    setLoggedIn(true);

  } catch (err) {
  if (err.response) {
    alert(err.response.data.message || "Login failed");
  } else {
    alert("Server not responding. Try again later.");
  }
}
};

// 🔐 SIGNUP
const register = async () => {

  // ✅ VALIDATION
  if (!email || !password) {
    alert("All fields are required");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/api/auth/register", {
      name: email.split("@")[0], // simple name
      email,
      password
    });

    alert("Account created successfully ✅");

    // go back to login
    setIsSignup(false);

  } catch (err) {
    if (err.response) {
      alert(err.response.data.error || "Signup failed");
    } else {
      alert("Server error");
    }
  }
};

  // ➕ ADD HABIT
  const addHabit = async () => {

  // ✅ VALIDATION
  if (!action) {
    alert("Please select an eco action");
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/api/habits/add", {
      userId,
      action
    });

    alert(res.data.message);

    // 🔄 refresh data
    fetchHabits();

    // ✅ reset dropdown after adding
    setAction("");

  } catch (err) {
  if (err.response) {
    alert(err.response.data.error || "Failed to add habit");
  } else {
    alert("Server error. Try again later.");
  }
}
};
        //FETCH HABITS
 const fetchHabits = async () => {
  try {
    const res = await axios.get(`http://localhost:5000/api/habits/${userId}`);
    setHabits(res.data.habits);
    setTotalPoints(res.data.totalPoints);

  } catch (err) {

    // ✅ BETTER ERROR HANDLING
    if (err.response) {
      alert(err.response.data.error || "Failed to fetch habits");
    } else if (err.request) {
      alert("Server not responding. Please try again.");
    } else {
      alert("Something went wrong.");
    }

  }
};

  // 🏆 FETCH LEADERBOARD
  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/leaderboard");
      setLeaderboard(res.data);
    } catch (err) {
      alert("Error fetching leaderboard");
    }
  };

  // 📊 CHART DATA
  const chartData = {
    labels: habits.map((h) => h.action),
    datasets: [
      {
        label: "Points Earned",
        data: habits.map((h) => h.points),
        borderWidth: 1
      }
    ]
  };

  // 🌍 SDG MAPPING (DYNAMIC)
  const sdgMap = {
    "Used public transport": "🚍 Reduces carbon emissions (SDG 13: Climate Action)",
    "Saved water": "💧 Conserves water resources (SDG 6: Clean Water)",
    "Avoided plastic": "♻️ Protects marine ecosystems (SDG 14: Life Below Water)",
    "Planted a tree": "🌱 Improves air quality (SDG 15: Life on Land)",
    "Used reusable bag": "🛍️ Reduces plastic waste (SDG 12: Responsible Consumption)",
    "Saved electricity": "💡 Saves energy (SDG 7: Clean Energy)",
    "Recycled waste": "♻️ Promotes waste management (SDG 12)",
    "Used bicycle": "🚴 Reduces pollution (SDG 3: Health & Well-being)",
    "Carpooled instead of driving alone": "🚗 Reduces emissions (SDG 13)",
    "Used renewable energy": "☀️ Promotes clean energy (SDG 7)",
    "Reduced food waste": "🍽️ Supports sustainability (SDG 12)"
  };

// 🔐 LOGIN SCREEN
if (!loggedIn) {
  return (
    <div style={{
      ...styles.container,
      background: "linear-gradient(to right, #a8e063, #56ab2f)"
    }}>
      <div style={styles.card}>

        <h1 style={styles.title}>
          {isSignup ? "📝 Sign Up" : "🔐 Login"}
        </h1>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* MAIN BUTTON */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            style={styles.loginBtnSmall}
            onClick={isSignup ? register : login}
          >
            {isSignup ? "Create Account" : "Login"}
          </button>
        </div>

        {/* SWITCH TEXT */}
        <p style={{ marginTop: "15px" }}>
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}
        </p>

        {/* SWITCH BUTTON */}
        <button
          style={styles.linkBtn}
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Login" : "Sign Up"}
        </button>

      </div>
    </div>
  );
}
  // 🌱 MAIN APP
  return (
    <div style={{
  ...styles.container,
  background: darkMode
    ? "#121212"
    : "linear-gradient(to right, #d4fc79, #96e6a1)"
}}>

  {/* 🌙 DARK MODE BUTTON */}
  <button
    style={styles.toggleTop}
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "🌞" : "🌙"}
  </button>
      <div style={styles.layout}>

        {/* LEFT PANEL */}
        <div style={{
  ...styles.left,
  backgroundColor: darkMode ? "#1e1e1e" : "#fff",
  color: darkMode ? "#fff" : "#000"
}}>
          <h1 style={styles.title}>🌱 Eco Tracker</h1>

          <select
  style={styles.input}
  value={action}   // 👈 ADD THIS LINE
  onChange={(e) => setAction(e.target.value)}
>
            <option value="">Select Eco Action</option>
            <option value="Used public transport">🚍 Used public transport</option>
            <option value="Saved water">💧 Saved water</option>
            <option value="Avoided plastic">♻️ Avoided plastic</option>
            <option value="Planted a tree">🌱 Planted a tree</option>
            <option value="Used reusable bag">🛍️ Used reusable bag</option>
            <option value="Saved electricity">💡 Saved electricity</option>
            <option value="Recycled waste">♻️ Recycled waste</option>
            <option value="Used bicycle">🚴 Used bicycle</option>
            <option value="Carpooled instead of driving alone">🚗 Carpooled instead of driving alone</option>
            <option value="Used renewable energy">☀️ Used renewable energy</option>
            <option value="Reduced food waste">🍽️ Reduced food waste</option>
          </select>

          <button style={styles.primaryBtn} onClick={addHabit}>
            ➕ Add Habit
          </button>

          <button style={styles.secondaryBtn} onClick={fetchHabits}>
            📊 Show Habits
          </button>

          <button style={styles.secondaryBtn} onClick={fetchLeaderboard}>
            🏆 Show Leaderboard
          </button>

          <button style={styles.logoutBtn} onClick={() => setLoggedIn(false)}>
            🚪 Logout
          </button>

          <h2 style={styles.points}>🌟 Total Points: {totalPoints}</h2>
        </div>

        {/* RIGHT PANEL */}
        <div style={{
  ...styles.right,
  backgroundColor: darkMode ? "#1e1e1e" : "#fff",
  color: darkMode ? "#fff" : "#000"
}}>

          {/* HABITS */}
          <h3>📋 Habits</h3>
          <ul style={styles.list}>
            {habits.map((h, index) => (
              <li key={index} style={{
  ...styles.listItem,
  background: darkMode ? "#2c2c2c" : "#f1f1f1",
  color: darkMode ? "#fff" : "#000"
}}>
                {h.action} <span style={styles.badge}>+{h.points}</span>
              </li>
            ))}
          </ul>

          {/* CHART */}
          <h3>📊 Points Chart</h3>
          <Bar data={chartData} />

          {/* 🏆 LEADERBOARD */}
          <h3>🏆 Leaderboard</h3>
          <ul style={{ padding: 0 }}>
            {leaderboard.map((u, i) => (
              <li
                key={i}
                style={{
                  listStyle: "none",
                  padding: "10px",
                  margin: "5px 0",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  background:
                    i === 0
                      ? "#ffd700"
                      : i === 1
                      ? "#c0c0c0"
                      : i === 2
                      ? "#cd7f32"
                      : "#f1f1f1"
                }}
              >
                {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "🏅"}{" "}
                {u.name} — {u.points} pts
              </li>
            ))}
          </ul>

          {/* 🌍 DYNAMIC SDG */}
          <h3>🌍 SDG Impact</h3>
          <div style={{
  ...styles.sdgBox,
  background: darkMode ? "#2c2c2c" : "#e8f5e9",
  color: darkMode ? "#fff" : "#000"
}}>
            {action ? (
              <p>
                <strong>{action}</strong> → {sdgMap[action]}
              </p>
            ) : (
              <p>Select an eco action to see its SDG impact 🌱</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;


// 🎨 STYLES
const styles = {
  container: {
  position: "relative",   // ✅ ADD THIS
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial"
},
  card: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "400px",
    textAlign: "center"
  },
  layout: {
    display: "flex",
    gap: "20px",
    width: "95%",
    maxWidth: "1200px"
  },
  left: {
    flex: 1,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px"
  },
  right: {
    flex: 2,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px",
    maxHeight: "80vh",
    overflowY: "auto"
  },
  title: {
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px"
  },
  primaryBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none"
  },
  secondaryBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none"
  },
  logoutBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  listItem: {
    background: "#f1f1f1",
    margin: "5px 0",
    padding: "8px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between"
  },
  badge: {
    background: "green",
    color: "#fff",
    padding: "3px 6px",
    borderRadius: "5px"
  },
  sdgBox: {
    marginTop: "10px",
    padding: "12px",
    background: "#e8f5e9",
    borderRadius: "10px"
  },
  loginBtnSmall: {
  width: "50%",              // 👈 smaller than inputs
  padding: "12px",
  marginTop: "10px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#28a745",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer"
  
},
  toggleTop: {
  position: "absolute",
  top: "20px",
  left: "20px",
  padding: "10px",
  borderRadius: "50%",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
  backgroundColor: "#333",
  color: "#fff",
  zIndex: 1000
},
linkBtn: {
  background: "none",
  border: "none",
  color: "#007bff",
  cursor: "pointer",
  textDecoration: "underline",
  fontSize: "14px"
}
};