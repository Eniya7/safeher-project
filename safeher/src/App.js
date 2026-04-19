import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Contacts from "./pages/Contacts";
import Emergency from "./pages/Emergency";
import Location from "./pages/Location";
import About from "./pages/About";

function App() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <Router>

      {/* NAVBAR */}
      <div style={styles.navbar}>

        {/* LOGO */}
        <div style={styles.logoBox}>
          <span style={styles.logo}>🛡️</span>
          <h2 style={styles.brand}>SafeHer</h2>
        </div>

        {/* LINKS */}
        <div>
          <a href="/" style={styles.link}>Home</a>
          <a href="/emergency" style={styles.link}>Emergency</a>
          <a href="/location" style={styles.link}>Location</a>
          <a href="/contacts" style={styles.link}>Contacts</a>
          <a href="/about" style={styles.link}>About</a>

          {user && (
            <span style={styles.user}>
              Hi, {user.name} 👋
            </span>
          )}

          {user ? (
            <button
              style={styles.btn}
              onClick={() => {
                localStorage.removeItem("currentUser");
                window.location.href = "/login";
              }}
            >
              LOGOUT
            </button>
          ) : (
            <>
              <a href="/login">
                <button style={styles.btn}>LOGIN</button>
              </a>
              <a href="/signup">
                <button style={styles.btn}>SIGNUP</button>
              </a>
            </>
          )}
        </div>

      </div>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/location" element={<Location />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </Router>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 25px",
    background: "#0a0a0f"
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  logo: {
    fontSize: "26px"
  },

  brand: {
    color: "#ff2e88",
    margin: 0,
    fontWeight: "700"
  },

  link: {
    margin: "0 12px",
    color: "white",
    textDecoration: "none",
    fontWeight: "600"
  },

  btn: {
    marginLeft: "10px",
    padding: "8px 16px",
    borderRadius: "25px",
    background: "#ff2e88",
    color: "white",
    border: "none",
    cursor: "pointer",

    fontWeight: "600",         
    letterSpacing: "0.5px",    
    fontSize: "13px",
    textTransform: "uppercase" 
  },

  user: {
    marginLeft: "10px",
    color: "white",
    fontWeight: "500"
  }
};

export default App;