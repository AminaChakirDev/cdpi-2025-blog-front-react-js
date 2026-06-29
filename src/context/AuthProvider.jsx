import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { isTokenValid } from "../utils/jwt.utils";

export function AuthProvider({ children }) {
  const storedToken = localStorage.getItem("token");
  
  if (storedToken && !isTokenValid(storedToken)) {
    localStorage.removeItem("token");
  }

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!storedToken && isTokenValid(storedToken),
  );

  function login(token) {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
  }

  function logout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}








