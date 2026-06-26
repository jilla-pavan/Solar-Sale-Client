import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import LoadingScreen from "./components/common/LoadingScreen";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingWhatsApp from "./components/common/FloatingWhatsApp";
import ScrollToTop from "./components/common/ScrollToTop";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import FloatingCall from "./components/common/FloatingCall";
import FloatingActions from "./components/common/FloatingActions";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="flex flex-col min-h-screen bg-premiumBg relative overflow-x-hidden">
          {/* Main Layout Elements */}
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

          {/* Interactive Floating Widgets */}
          <FloatingActions />
          <ScrollToTop />
        </div>
      )}
    </>
  );
}

export default App;
