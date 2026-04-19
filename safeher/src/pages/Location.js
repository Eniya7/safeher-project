import React, { useState } from "react";

function Location() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");

  if (!user) window.location.href = "/login";

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {

      const url = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
      setLink(url);
      setMsg("📍 Location fetched!");

    }, () => {
      setMsg("❌ Location access denied");
    });
  };

  const shareLocation = () => {
    if (!link) {
      setMsg("❌ Get location first");
      return;
    }

    const contacts = user.contacts || [];

    if (contacts.length === 0) {
      setMsg("❌ No contacts found");
      return;
    }

    const numbers = contacts.map(c => c.phone).join(", ");

    setMsg(`📩 Location shared with:
${numbers}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>📍 Location Sharing</h2>

        <button style={styles.btn} onClick={getLocation}>
          Get Location
        </button>

        {link && (
          <>
            <a href={link} target="_blank" rel="noreferrer" style={styles.map}>
              🌍 Open in Maps
            </a>

            <button style={styles.shareBtn} onClick={shareLocation}>
              Share Location
            </button>
          </>
        )}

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
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  title: {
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
  shareBtn: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    background: "#22c55e",   
    color: "white",
    border: "none",
    marginTop: "10px"
  },
  map: {
    display: "block",
    marginTop: "15px",
    color: "#2563eb",   
    fontWeight: "500"
  },
  msg: {
    marginTop: "10px",
    color: "#16a34a",   
    whiteSpace: "pre-line"
  }
};

export default Location;