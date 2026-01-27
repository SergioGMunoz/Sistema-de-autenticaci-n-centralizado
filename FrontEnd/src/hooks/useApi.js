import { useState, useCallback } from "react";
import axios from "axios";

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiCall = useCallback(async (endpoint, options = {}) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const baseURL = import.meta.env.VITE_API_URL;

      // Headers
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options.headers,
      };
      // Añadir token
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      // Axios library
      // DOC: https://axios-http.com/docs/api_intro
      const { data } = await axios({
        url: `${baseURL}${endpoint}`,
        headers,
        // Here options like the method and all the things
        ...options,
      });
      // Return information
      return data;
    } catch (err) {
      // Credenciales incorrectas o no acceso
      if (err.response?.status === 401 && !endpoint.includes("/login")) {
        localStorage.removeItem("token");
        localStorage.removeItem("authToken");
        // Si no estas en login redirigir
        if (!window.location.pathname.includes("/login")) {
          setTimeout(() => {
            window.location.href = "/login";
          }, 100);
        }
      }

      // Throw postman errors
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      console.error("API Error:", errorMessage);
      throw err;
    } finally {
      // Not loading anymore
      setLoading(false);
    }
  }, []);

  return { apiCall, loading, error };
};
