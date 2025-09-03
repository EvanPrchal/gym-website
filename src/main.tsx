import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Route, Routes, BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.tsx";
import Nav from "./Nav.tsx";
import ChooseUser from "./ChooseUser.tsx";
import Classes from "./Classes.tsx";
import Trainers from "./Trainers.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/join" element={<ChooseUser />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/trainers" element={<Trainers />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
