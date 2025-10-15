import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then((res) => res.json())
      .then((d) => setStatus("Message sent!"));
  };

  return (
    <section style={{ padding: "50px", textAlign: "center", background: "#f1f1f1" }}>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea placeholder="Message" required onChange={(e) => setForm({ ...form, message: e.target.value })}></textarea>
        <br />
        <button type="submit">Send</button>
      </form>
      <p>{status}</p>
    </section>
  );
};

export default Contact;
