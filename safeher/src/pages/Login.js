import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        user
      );

      alert(res.data.message);

      localStorage.setItem("currentUser", JSON.stringify(res.data.user));

      window.location.href = "/";

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <input style={styles.input} placeholder="Email"
          onChange={(e) => setUser({ ...user, email: e.target.value })} />

        <input style={styles.input} type="password" placeholder="Password"
          onChange={(e) => setUser({ ...user, password: e.target.value })} />

        <button style={styles.btn} onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#f5f7fa",   
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",    
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  title: {
    color: "#333"   
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",  
    background: "white",
    color: "black"
  },
  btn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    background: "#ff2e88",
    color: "white",
    border: "none",
    fontWeight: "600"
  }
};

export default Login;