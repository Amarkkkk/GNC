import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import 'leaflet/dist/leaflet.css';
import "./App.css";
import CampusMap from "./components/map/campusMap.jsx";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <CampusMap/>
  </React.StrictMode>
);