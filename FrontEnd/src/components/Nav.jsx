import { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Button from "@components/Buttons/Button";
import { useAlert } from "../contexts/AlertContext";
import { useAuth } from "../hooks/useAuth.js";
import { useApi } from "../hooks/useApi.js";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const themeContext = useContext(ThemeContext);
  const { apiCall } = useApi();
  const [userName, setUserName] = useState("Usuario");

  // For alert management
  const { showAlert } = useAlert();

  // Logout
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Obtener nombre del usuario desde el endpoint /me
  useEffect(() => {
    let isMounted = true;

    const fetchUserName = async () => {
      try {
        const res = await apiCall("/profile");
        if (isMounted) {
          console.log("Respuesta de /profile:", res);
          const name = res?.data?.[0]?.name || res?.[0]?.name || "Usuario";
          setUserName(name);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Error al obtener datos del usuario:", error);
          // No establecer nombre por defecto si es error 401, 
          // el hook ya se encargará de redirigir
          if (error.response?.status !== 401) {
            setUserName("Usuario");
          }
        }
      }
    };

    fetchUserName();

    return () => {
      isMounted = false;
    };
  }, [apiCall]);

  // Función de prueba para mostrar la alerta
  const handleLogout = async () => {
    const confirmed = await showAlert({
      title: "¿Está seguro de cerrar sesión?",
      message: "Irá a la página de inicio de sesión",
    });
    if (confirmed) {
      console.log("Logging out");
      try {
        await logout();
        navigate("/login");
      } catch (e) {
        console.error("Error  logout:", e);
      }
    } else {
      console.log("No se ha decidido cerrar sesión en la alerta");
    }
  };

  const handleThemeClick = () => {
    console.log("Click detectado en botón de tema");
    console.log("themeContext:", themeContext);
    console.log("toggleTheme type:", typeof themeContext?.toggleTheme);
    if (themeContext && typeof themeContext.toggleTheme === "function") {
      console.log("Ejecutando toggleTheme");
      themeContext.toggleTheme();
    } else {
      console.log("No se puede ejecutar toggleTheme");
    }
  };

  return (
    <nav className="flex items-center justify-between p-6">
      {/* Greeting */}
      <h1 style={{ color: "var(--heading-color)" }}>Hola, {userName}</h1>
      {/* Buttons */}
      {/* This btns will be updated with the button component */}
      <div className="flex items-center gap-4">
        {/* Dark mode button - TODO*/}
        <Button
          onClick={handleThemeClick}
          ariaLabel="Botón para cambiar modo"
          className="px-2 py-2 bg-white text-black rounded-(--radius-button) font-family-body font-semibold shadow-md transition-transform duration-200 hover:scale-110 hover:-translate-y-1 cursor-pointer"
        >
          <p>
            <Brightness4Icon />
          </p>
        </Button>

        {/* Logout button */}
        <Button
          onClick={handleLogout}
          ariaLabel="Cerrar sesión"
          className="px-6 py-2 bg-white text-black rounded-(--radius-button) shadow-md transition-transform duration-200 hover:scale-110 hover:-translate-y-1 cursor-pointer"
        >
          <p>Cerrar Sesión</p>
        </Button>
      </div>
    </nav>
  );
};

export default Nav;
