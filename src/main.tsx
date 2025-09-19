import { createRoot } from "react-dom/client";
import "@ant-design/v5-patch-for-react-19";
//@ts-ignore
import "./index.css";
import MainPage from "./pages/mainPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import SellPage from "./pages/sellPage";

createRoot(document.getElementById("root")!).render(
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<MainPage />} />
        <Route path="/login*" element={<Login />} />
        <Route path="/register*" element={<Register />} />
        <Route path="/sell*" element={<SellPage />} />
      </Routes>
    </BrowserRouter>
  </>
);
