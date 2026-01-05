import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Auth/Login"
import Signup from "./pages/Auth/Signup"
import HomePage from "./pages/Home/HomePage"
import ProtectedRoutes from "./components/ProtectedRoutes"
import { AuthProvider } from "./context/AuthContext"
import PublicLayout from "./layouts/PublicLayout"
import DashboardLayout from "./layouts/DashboardLayout"
import UserDashboard from "./pages/Dashboard/UserDashboard"
import CaseDetails from "./pages/Dashboard/CaseDetails"
import MyCollaborations from "./pages/MyCollaborations"
import Profile from "./pages/Profile"

const App = () => {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>

            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
            <Route path="/signup" element={<PublicLayout><Signup /></PublicLayout>} />


            <Route path="/dashboard" element={
              <ProtectedRoutes>
                <DashboardLayout><UserDashboard /></DashboardLayout>
              </ProtectedRoutes>
            } />

            <Route path="/cases/:id" element={
              <ProtectedRoutes>
                <DashboardLayout><CaseDetails /></DashboardLayout>
              </ProtectedRoutes>
            } />

            <Route path="/my-collaborations" element={
              <ProtectedRoutes>
                <DashboardLayout><MyCollaborations /></DashboardLayout>
              </ProtectedRoutes>
            } />

            <Route path="/profile" element={
              <ProtectedRoutes>
                <DashboardLayout><Profile /></DashboardLayout>
              </ProtectedRoutes>
            } />

          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
