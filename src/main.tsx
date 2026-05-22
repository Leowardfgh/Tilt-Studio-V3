import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Page1 from "./pages/Page1.tsx";
import Page2 from "./pages/Page2.tsx";
import Page3 from "./pages/Page3.tsx";
import Lost from "./pages/Lost.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Page1 />} />
        <Route path="*" element={<Lost />} />
        <Route path="/Accueil" element={<Page1 />} />
        <Route path="/Medias" element={<Page2 />} />
        <Route path="/Jeu" element={<Page3 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
