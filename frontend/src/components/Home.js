import React, { useEffect, useState } from "react";

const Home = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/home")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <section style={{ padding: "50px", textAlign: "center" }}>
      <h2>Welcome to {data.club_name}</h2>
      <p>{data.description}</p>
      <p><strong>Contact:</strong> {data.contact_email}</p>
      <p><strong>Location:</strong> {data.location}</p>
    </section>
  );
};

export default Home;
