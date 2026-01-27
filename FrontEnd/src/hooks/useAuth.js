import { useApi } from "./useApi";

export const useAuth = () => {
  const { apiCall } = useApi();

  const login = async (credentials) => {
    try {
      const data = await apiCall("/login", {
        method: "POST",
        data: credentials,
      });

      if (data?.token) {
        localStorage.setItem("token", data.token);
        return data;
      } else {
        throw new Error("No token received from server");
      }
    } catch (err) {
      localStorage.removeItem("token");
      console.error("Login failed:", err);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await apiCall("/logout", {
        method: "POST",
      });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      // Siempre limpiar token al hacer logout
      localStorage.removeItem("token");
      localStorage.removeItem("authToken");
    }
  };

  const verifyToken = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return false;

      const data = await apiCall("/me", {
        method: "GET",
      });

      return data ? true : false;
    } catch (err) {
      console.error("Token verification failed:", err);
      localStorage.removeItem("token");
      return false;
    }
  };

  return { login, logout, verifyToken };
};
