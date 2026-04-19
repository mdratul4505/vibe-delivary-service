import { createContext, useContext, useMemo, useState, useEffect } from "react";

// Mock user data for testing
const mockUsers = [
  {
    id: "1",
    email: "customer@vube.com",
    password: "customer123",
    name: "John Customer",
    role: "customer",
    avatar: null,
  },
  {
    id: "2",
    email: "driver@vube.com",
    password: "driver123",
    name: "Mike Driver",
    role: "driver",
    avatar: null,
  },
  {
    id: "3",
    email: "admin@vube.com",
    password: "admin123",
    name: "Sarah Admin",
    role: "admin",
    avatar: null,
  },
];

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("vube_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        localStorage.removeItem("vube_user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError("");
      setLoading(true);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const account = mockUsers.find(
        (entry) => entry.email === email && entry.password === password
      );

      if (!account) {
        setError("Invalid email or password");
        setLoading(false);
        return { success: false };
      }

      const userData = { ...account };
      delete userData.password; // Don't store password in state

      setUser(userData);
      localStorage.setItem("vube_user", JSON.stringify(userData));
      setLoading(false);
      return { success: true, user: userData };
    } catch (err) {
      setError("Login failed. Please try again.");
      setLoading(false);
      return { success: false };
    }
  };

  const register = async (email, password, name) => {
    try {
      setError("");
      setLoading(true);

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Check if user already exists
      const existingUser = mockUsers.find((user) => user.email === email);
      if (existingUser) {
        setError("User already exists with this email");
        setLoading(false);
        return { success: false };
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        role: "customer",
        avatar: null,
      };

      // Add to mock users (in real app, this would be saved to database)
      mockUsers.push({ ...newUser, password });

      setUser(newUser);
      localStorage.setItem("vube_user", JSON.stringify(newUser));
      setLoading(false);
      return { success: true, user: newUser };
    } catch (err) {
      setError("Registration failed. Please try again.");
      setLoading(false);
      return false;
    }
  };

  const loginWithGoogle = async () => {
    try {
      setError("");
      setLoading(true);

      // Simulate Google OAuth popup delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock Google user
      const googleUser = {
        id: "google_" + Date.now(),
        email: "user@gmail.com",
        name: "Google User",
        role: "customer",
        avatar: "https://via.placeholder.com/40",
      };

      setUser(googleUser);
      localStorage.setItem("vube_user", JSON.stringify(googleUser));
      setLoading(false);
      return true;
    } catch (err) {
      setError("Google sign-in failed. Please try again.");
      setLoading(false);
      return false;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      localStorage.removeItem("vube_user");
      setError("");
    } catch (err) {
      setError("Logout failed");
    }
  };

  const value = useMemo(
    () => ({ user, error, loading, login, register, loginWithGoogle, logout }),
    [user, error, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
