import React from "react";
import EnergyPanel from "./Components/Energypanel.jsx"; // correct case
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Solar Info</a></li>
          <li><a href="#">Energy Saver</a></li>
          <li><a href="#">About</a></li>
        </ul>
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <button>🔍</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Smart Energy Consumption Analyzer ⚡</h1>
          <h2>Energy Consumption Panel</h2>
          <EnergyPanel />
        </div>
      </section>

      {/* SIDE IMAGES */}
      <section className="side-images">
        {/* Left image with text */}
        <div className="image-with-text">
          <img src="/image2.jpg" alt="Save Energy" />
          <p>
            <strong>Save Energy, Protect the Planet</strong><br />
            Saving energy reduces costs, lowers carbon emissions, and conserves natural resources. Simple actions like turning off unused devices, using efficient appliances, and monitoring consumption make a big impact on the environment and promote sustainable living.
          </p>
        </div>

        {/* Right image with text */}
        <div className="image-with-text">
          <img src="/3.jpg" alt="Sustainable Living" />
          <p>
            <strong>Smart Energy, Smarter Future</strong><br />
            Adopting energy-efficient practices and renewable sources ensures a sustainable future. By being mindful of our energy use, we can support environmental protection, reduce waste, and create a cleaner, healthier world for generations to come.
          </p>
        </div>
      </section>

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Menu</h2>
        <ul>
          <li>Dashboard</li>
          <li>Usage Stats</li>
          <li>Settings</li>
          <li>Help</li>
        </ul>
      </aside>
    </div>
  );
}

export default App;
