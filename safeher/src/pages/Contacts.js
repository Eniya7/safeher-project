import React, { useState, useEffect } from "react";
import axios from "axios";

function Contacts() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", relation: "" });
  const [msg, setMsg] = useState("");

  if (!user) window.location.href = "/login";

  useEffect(() => {
    setContacts(user.contacts || []);
  }, [user]);

  const addContact = async () => {
    if (!form.name || !form.phone || !form.relation) {
      setMsg("❌ Fill all fields");
      return;
    }

    const updatedContacts = [...contacts, form];

    try {
      await axios.post("http://localhost:5000/api/users/updateContacts", {
        email: user.email,
        contacts: updatedContacts
      });

      setContacts(updatedContacts);

      const updatedUser = { ...user, contacts: updatedContacts };
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));

      setForm({ name: "", phone: "", relation: "" });
      setMsg("✅ Contact added!");

    } catch {
      setMsg("❌ Failed to add");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>📞 Contacts</h2>

        <input style={styles.input} placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input style={styles.input} placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />

        <input style={styles.input} placeholder="Relation"
          value={form.relation}
          onChange={(e) => setForm({ ...form, relation: e.target.value })} />

        <button style={styles.btn} onClick={addContact}>
          ➕ Add Contact
        </button>

        {msg && <p style={styles.msg}>{msg}</p>}

        {/* LIST */}
        <div style={styles.list}>
          {contacts.map((c, i) => (
            <div key={i} style={styles.contact}>
              <p>👤 {c.name}</p>
              <p>📞 {c.phone}</p>
              <p>❤️ {c.relation}</p>
            </div>
          ))}
        </div>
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
    padding: "10px",
    borderRadius: "8px",
    background: "#ff2e88",
    color: "white",
    border: "none",
    fontWeight: "600"
  },
  msg: {
    color: "#16a34a",  
    marginTop: "5px"
  },
  list: {
    marginTop: "15px"
  },
  contact: {
    background: "#f1f5f9",   
    padding: "10px",
    margin: "6px 0",
    borderRadius: "8px",
    color: "#333"
  }
};

export default Contacts;