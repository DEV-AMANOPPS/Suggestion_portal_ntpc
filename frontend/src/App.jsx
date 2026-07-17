import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import SubmitSuggestion from "./pages/SubmitSuggestion.jsx";
import SuggestionDetail from "./pages/SuggestionDetail.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  const location = useLocation();
  const hiddenOn = ["/", "/login", "/register"];
  const showNavbar = !hiddenOn.includes(location.pathname);
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{ style: { fontSize: "14px" } }}
      />
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="employee">
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/submit"
          element={
            <ProtectedRoute allowedRole="employee">
              <SubmitSuggestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/suggestions/:id"
          element={
            <ProtectedRoute>
              <SuggestionDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
