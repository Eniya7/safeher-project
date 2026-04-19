import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    contactName: "",
    phone: "",
    relation: ""
  });

  const handleSignup = async () => {
    try {
      const userData = {
        name: user.name,
        email: user.email,
        password: user.password,
        contacts: [
          {
            name: user.contactName,
            phone: user.phone,
            relation: user.relation
          }
        ]
      };

      const res = await axios.post(
        "http://localhost:5000/api/users/signup",
        userData
      );

      alert(res.data.message);

      localStorage.setItem("currentUser", JSON.stringify(res.data.user));

      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        <input style={styles.input} placeholder="Name"
          onChange={(e) => setUser({ ...user, name: e.target.value })} />

        <input style={styles.input} placeholder="Email"
          onChange={(e) => setUser({ ...user, email: e.target.value })} />

        <input style={styles.input} type="password" placeholder="Password"
          onChange={(e) => setUser({ ...user, password: e.target.value })} />

        <h4 style={styles.sub}>Emergency Contact</h4>

        <input style={styles.input} placeholder="Contact Name"
          onChange={(e) => setUser({ ...user, contactName: e.target.value })} />

        <input style={styles.input} placeholder="Phone"
          onChange={(e) => setUser({ ...user, phone: e.target.value })} />

        <input style={styles.input} placeholder="Relation"
          onChange={(e) => setUser({ ...user, relation: e.target.value })} />

        <button style={styles.btn} onClick={handleSignup}>
          Signup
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
    width: "320px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  title: {
    color: "#333"   
  },
  sub: {
    color: "#666", 
    marginTop: "10px"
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
    marginTop: "10px",
    fontWeight: "600"
  }
};

export default Signup;