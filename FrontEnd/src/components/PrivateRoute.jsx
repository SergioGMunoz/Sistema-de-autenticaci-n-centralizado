import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import CircularProgress from "@mui/material/CircularProgress";

const PrivateRoute = ({ children }) => {
  const { verifyToken } = useAuth();
  const [isValidating, setIsValidating] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const isValid = await verifyToken();
      setIsAuthenticated(isValid);
      setIsValidating(false);
    };

    checkAuth();
  }, [verifyToken]);

  if (isValidating) {
    return (
      <div
        className="flex justify-center items-center h-screen"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        <CircularProgress sx={{ color: "var(--color-accent)" }} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoute;
