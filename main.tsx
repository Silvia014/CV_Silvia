import React from "react";
import { createRoot } from "react-dom/client";
import Home from "./Home";
import "./index.css";
document.documentElement.classList.add("dark");
createRoot(document.getElementById("root")!).render(<Home />);
