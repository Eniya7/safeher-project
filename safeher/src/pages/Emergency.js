import React, { useEffect, useState } from "react";

function Emergency() {
  const [contacts, setContacts] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
    setContacts(updatedUser?.contacts || []);
  }, []);

  const sendSOS = () => {
    navigator.geolocation.getCurrentPosition((pos) => {

      if (contacts.length === 0) {
        setMsg("❌ No contacts found");
        return;
      }

      const numbers = contacts.map(c => c.phone).join(", ");

      const message = `🚨 Alert sent to:
${numbers}

📍 Location:
https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;

      setMsg(message);

    }, () => {
      setMsg("❌ Location access denied");
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🚨 Emergency Alert</h2>

        {/* CONTACT LIST */}
        <div style={styles.list}>
          {contacts.map((c, i) => (
            <div key={i} style={styles.contact}>
              <p>👤 {c.name}</p>
              <p>📞 {c.phone}</p>
              <p>❤️ {c.relation}</p>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <button style={styles.btn} onClick={sendSOS}>
          SEND SOS
        </button>

        {/* MESSAGE */}
        {msg && <p style={styles.msg}>{msg}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#f5f7fa",   
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "120px"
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
    color: "#333",
    marginBottom: "15px"
  },

  list: {
    marginBottom: "15px"
  },

  contact: {
    background: "#f1f5f9",   
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    color: "#333"
  },

  btn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    background: "#ff2e88",
    color: "white",
    border: "none",
    fontWeight: "600"
  },

  msg: {
    marginTop: "10px",
    color: "#16a34a",
    whiteSpace: "pre-line"
  }
};

export default Emergency;