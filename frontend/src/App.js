import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <Header />
      <main>
        <Home />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
