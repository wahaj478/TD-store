import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Loader from "./Components/Loader";

import Home from "./Pages/Home";
import Product from "./Pages/Products";
import Marquee from "./Pages/Marquee";

import Login from "./Components/Login";
import SignUp from "./Components/SignUp";

function App() {
  return (
    <BrowserRouter>
      <Loader />

      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <Marquee />
            <Product /> 
            <Footer />
          </>
        } />


        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignUp />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;