import { createContext, useContext, useState, useEffect } from "react";

// Create context
const AuthContext = createContext();

// Custom hook to use auth easily
export const useAuth = () => {
  return useContext(AuthContext);
};

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("newsreader_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Login function
  const login = (username, role = "regular") => {
    const newUser = { username, role };
    setUser(newUser);
    localStorage.setItem("newsreader_user", JSON.stringify(newUser));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("newsreader_user");
  };

  // Check if logged in
  const isAuthenticated = () => {
    return user !== null;
  };

  // Check if admin
  const isAdmin = () => {
    return user?.role === "admin";
  };

  const getAllUserArticles = () => {
  return savedArticlesByUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};