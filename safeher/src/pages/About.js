import React from "react";

function About() {
  return (
    <div style={styles.container}>

      {/* TITLE */}
      <h1 style={styles.mainTitle}>About SafeHer</h1>

      <p style={styles.subtitle}>
        Empowering women with technology for a safer tomorrow.
      </p>

      {/* CARDS */}
      <div style={styles.grid}>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🛡️ Our Mission</h3>
          <p style={styles.text}>
            SafeHer aims to provide women with instant safety tools like SOS alerts,
            real-time location tracking, and emergency contact support — all in one platform.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>⚡ What We Offer</h3>
          <p style={styles.text}>
            Send alerts instantly, share live location, and stay connected with trusted contacts
            during emergencies — ensuring help is always one tap away.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🚀 Our Vision</h3>
          <p style={styles.text}>
            To create a safer environment where technology acts as a guardian,
            empowering women to move freely and confidently.
          </p>
        </div>

      </div>

    </div>
  );
}

const styles = {
  container: {
    background: "#f5f7fa",   
    minHeight: "100vh",
    padding: "80px 20px",
    textAlign: "center",
    color: "#333"
  },

  mainTitle: {
    color: "#333",
    fontSize: "40px",
    marginBottom: "10px"
  },

  subtitle: {
    color: "#666",
    marginBottom: "50px"
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap"
  },

  card: {
    background: "white",   
    padding: "25px",
    borderRadius: "12px",
    width: "260px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "0.3s"
  },

  cardTitle: {
    color: "#ff2e88",   
    marginBottom: "10px"
  },

  text: {
    color: "#555",
    fontSize: "14px"
  }
};

export default About;