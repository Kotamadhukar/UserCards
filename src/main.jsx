import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { UsersProvider } from "./context/UsersContext.jsx";  

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UsersProvider>     
      <App />
    </UsersProvider>
  </React.StrictMode>
);

