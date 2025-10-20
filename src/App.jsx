import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { Home } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Toaster position="top-center" />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/login" element={<LoginPage />} />
            <Route path="/forget" element={<ForgotPassword />} />
            <Route path="/sign-up" element={<RegisterPage />} />
            <Route path="/admin/*" element={<AdminPage />} /> */}

          {/* 404 Page Not Found */}
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
