import type React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import FilterDashboard from "./pages/FilterDashboard";
import ProtectedLayout from "./layout/ProtectedLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

const App: React.FC = ()=> {
  return (
    <Router>
      <Routes>
        <Route  element={<Layout />}>
          <Route path="/login" element={<Login/>}/>
          <Route path="/" element={<Home />}/>
          {/* Protected routes */}
          <Route  element={<ProtectedLayout />}>
            <Route path="/dashb" element={<Dashboard/>}/>
            <Route path="/filterdashb" element={<FilterDashboard/>}/>
            <Route path="/about" element={<About />}/>
            <Route path="/contact" element={<Contact />}/>
          </Route>
        </Route>
      </Routes>
    </Router>
  )
}

export default App;
