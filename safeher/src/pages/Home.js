import React from "react";

function Home() {
  return (
    <div style={styles.container}>

      <p style={styles.badge}>• Trusted by 50,000+ Women</p>

      <h1 style={styles.title}>
        Stay Safe <span style={{ color: "#ff2e88" }}>Anytime</span>, Anywhere
      </h1>

      <p style={styles.desc}>
        SafeHer empowers women with instant SOS alerts, real-time location sharing,
        and emergency contacts — ensuring safety at your fingertips.
      </p>

      <button style={styles.sosBtn}>
        🚨 SEND SOS ALERT
      </button>

      {/* CARDS */}
      <div style={styles.grid}>

        {/* CARD 1 */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <h3 style={styles.cardTitle}>📍 Live Tracking</h3>
          <p style={styles.cardText}>
            Share real-time location instantly
          </p>
        </div>

        {/* CARD 2 */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <h3 style={styles.cardTitle}>⚡ Instant Alert</h3>
          <p style={styles.cardText}>
            Send SOS alerts with one tap
          </p>
        </div>

        {/* CARD 3 */}
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <h3 style={styles.cardTitle}>📞 Emergency Contacts</h3>
          <p style={styles.cardText}>
            Quick access to trusted people
          </p>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "80px 20px",
    background: "#f5f7fa",   
    minHeight: "100vh",
    color: "#333"
  },

  badge: {
    background: "#e0e7ff",
    display: "inline-block",
    padding: "8px 15px",
    borderRadius: "20px",
    color: "#4f46e5",
    marginBottom: "20px",
    fontWeight: "500"
  },

  title: {
    fontSize: "48px",
    fontWeight: "700"
  },

  desc: {
    color: "#555",
    maxWidth: "600px",
    margin: "20px auto"
  },

  sosBtn: {
    padding: "15px 30px",
    borderRadius: "30px",
    background: "#ff2e88",
    color: "white",
    border: "none",
    fontWeight: "700",
    marginTop: "20px",
    boxShadow: "0 4px 15px rgba(255,46,136,0.3)"
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "60px",
    flexWrap: "wrap"
  },

  card: {
    background: "white",   
    padding: "25px",
    borderRadius: "12px",
    width: "220px",
    transition: "0.3s",
    cursor: "pointer"
  },

  cardTitle: {
    color: "#ff2e88",
    marginBottom: "10px"
  },

  cardText: {
    color: "#555"
  }
};

export default Home;