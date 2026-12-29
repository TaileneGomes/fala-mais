import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/brand.css";
import "./styles/app.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// PWA: permite instalar no celular e abrir mesmo com internet instável.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .catch((error) => console.error("Service worker não registrado:", error));
  });
}
