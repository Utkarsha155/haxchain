import { Toaster } from "react-hot-toast"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const PublicLayout = ({ children }) => {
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
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

export default PublicLayout
