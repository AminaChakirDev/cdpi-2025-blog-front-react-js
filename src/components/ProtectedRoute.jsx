import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { isTokenValid } from "../utils/jwt.utils"
import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"

export default function ProtectedRoute({ children, role }) {
   const { isLoggedIn, logout } = useContext(AuthContext)
   const token = localStorage.getItem("token")

   if (!isLoggedIn || !isTokenValid(token)) {
      logout()
      return <Navigate to="/connexion" />
   }

   if (role) {
      const { role: userRole } = jwtDecode(token)
      if (userRole !== role) {
         return <Navigate to="/" />
      }
   }
   return children
}

