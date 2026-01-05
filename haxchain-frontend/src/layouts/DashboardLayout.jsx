import { Toaster } from "react-hot-toast"
import DashboardNavbar from "../components/DashboardNavbar"

const DashboardLayout = ({ children }) => {
  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#020617",
            color: "#e5e7eb",
            border: "1px solid rgba(255,255,255,0.1)"
          }
        }}
      />
      <DashboardNavbar />
      <main className="px-4 sm:px-6 lg:px-10 py-6">
        {children}
      </main>
    </>
  )
}

export default DashboardLayout
