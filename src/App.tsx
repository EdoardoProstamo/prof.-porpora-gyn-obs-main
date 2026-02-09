import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Index from "@/pages/Index";
import Servizi from "@/pages/Servizi";
import Contatti from "@/pages/Contatti";
import Privacy from "@/pages/Privacy";
import Cookie from "@/pages/Cookie";
import NotFound from "@/pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Header />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/servizi" element={<Servizi />} />
      <Route path="/contatti" element={<Contatti />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/cookie" element={<Cookie />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
);

export default App;
