import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CryptoProvider } from "./context/CryptoContext";
import Home from "./pages/Home";
import Analysis from "./pages/Analysis";
import Settings from "./pages/Settings";
import Navbar from "./components/Navbar";
import useFetchCrypto from "./hooks/useFetchCrypto";

function AppInner() {
  useFetchCrypto();

  return (
    <div className="pt-16">{/* padding to offset fixed navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <CryptoProvider>
      <BrowserRouter>
        <Navbar />
        <AppInner />
      </BrowserRouter>
    </CryptoProvider>
  );
}

export default App;