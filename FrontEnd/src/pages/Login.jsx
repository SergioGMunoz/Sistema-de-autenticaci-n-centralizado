import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Button from "../components/Buttons/Button.jsx";
import useSpeak from "../hooks/useSpeak.js";
import { ThemeContext } from "../contexts/ThemeContext";
import {useAuth} from "../hooks/useAuth.js";

const Login = () => {
  const themeContext = useContext(ThemeContext);
  const navigate = useNavigate();
  // Login logic
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const {login, verifyToken} = useAuth();

  // Redirect to home if already logged in with valid token
  useEffect(() => {
    const checkIfLoggedIn = async () => {
      const isValid = await verifyToken();
      if (isValid) {
        navigate("/");
      }
    };
    checkIfLoggedIn();
  }, [navigate, verifyToken]);

  const handleThemeClick = () => {
    if (themeContext && typeof themeContext.toggleTheme === "function") {
      themeContext.toggleTheme();
    }
  };

  // Try to Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await login({ email, password });
      navigate("/", { replace: true }); // Use navigate instead of window.location
    } catch (e) {
      setError("Credenciales incorrectas");
      console.log("Error al iniciar sesion", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen p-5"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Botón de modo oscuro - posicionado arriba a la derecha */}
      <div className="absolute top-4 right-4">
        <Button
          onClick={handleThemeClick}
          ariaLabel="Botón para cambiar modo"
          style={{
            backgroundColor: "var(--color-secondary)",
            color: "var(--color-accent)",
            padding: "8px",
            borderRadius: "24px",
            border: "none",
            cursor: "pointer",
          }}
        >
          <Brightness4Icon />
        </Button>
      </div>

      <div className="flex flex-col items-center w-full max-w-sm p-8 space-y-8">
        {/* Contenedor del Ícono */}
        <div
          className="p-4 shadow-xl rounded-(--radius-card)"
          style={{
            backgroundColor: "var(--color-secondary)",
            boxShadow: "0 8px 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <PersonIcon
            sx={{
              fontSize: "48px",
              color: "var(--color-text)",
            }}
          />
        </div>

        {/* Título */}
        <h1
          className="text-2xl font-bold"
          style={{
            color: "var(--heading-color)",
            fontFamily: "var(--font-family-heading)",
            fontSize: "var(--font-size-h1)",
          }}
        >
          Iniciar Sesión
        </h1>

        <form className="w-full space-y-6" onSubmit={handleSubmit}>
          {/* Input Correo Electrónico */}
          <input
            ref={useSpeak()}
            aria-label="Campo de correo electrónico"
            type="email"
            placeholder="Correo electrónico"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 border-none text-center shadow-lg rounded-(--radius-button) focus:ring-2 focus:ring-(--color-accent) focus:ring-opacity-50 transition duration-300"
            style={{
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-text)",
              fontFamily: "var(--font-family-body)",
            }}
          />

          {/* Input Contraseña */}
          <input
            ref={useSpeak()}
            aria-label="Campo de contraseña"
            placeholder="Contraseña"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 border-none text-center shadow-lg rounded-(--radius-button) focus:ring-2 focus:ring-(--color-accent) focus:ring-opacity-50 transition duration-300"
            style={{
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-text)",
              fontFamily: "var(--font-family-body)",
            }}
          />

          {/* Mensaje error si error */}
          {error && <p className="text-red-700">{error}</p>}

          {/* Botón Acceder usando el componente Button.jsx */}
          <div>
            <Button
              ref={useSpeak()}
              aria-label={"Botón acceder"}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Cargando..." : "Acceder"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
