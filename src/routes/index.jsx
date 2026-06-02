import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PersonalData from "../pages/PersonalData";
import Dashboard from "../pages/Dashboard";
import DailyIncome from "../pages/DailyIncome";
import DailyExpense from "../pages/DailyExpense";
import MandatoryExpense from "../pages/MandatoryExpense";
import Settings from "../pages/Settings";
import ScrollToTop from "../components/ScrollToTop";

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/personal-data" element={<PersonalData />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/daily-income" element={<DailyIncome />} />
        <Route path="/daily-expense" element={<DailyExpense />} />
        <Route path="/mandatory-expense" element={<MandatoryExpense />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
