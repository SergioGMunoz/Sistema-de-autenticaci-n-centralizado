import { useReducer, useEffect, useCallback } from "react";
import Card from "@components/Cards/Card";
import List from "@components/Lists/List";
import { useApi } from "@hooks/useApi";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

// Definición inicial del estado
const initialState = {
  sessions: [],
  loading: false,
};

// Lógica para el manejo de las sesiones activas
const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "UPDATE_SESSIONS":
      return { ...state, sessions: action.payload, loading: false };
    case "DELETE_SESSION": {
      const newSessions = state.sessions.filter((session) => session.id !== action.payload);
      return { ...state, sessions: newSessions };
    }
    default:
      return state;
  }
};

const ActiveSessionsCard = () => {
  const { apiCall } = useApi();
  const [state, dispatch] = useReducer(reducer, initialState);

  // Cargar sesiones activas al montar el componente
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        dispatch({ type: "SET_LOADING", payload: true });
        const data = await apiCall('/sessions');
        if (data?.data && Array.isArray(data.data)) {
          const formattedSessions = data.data.map(session => {
            const browser = session.user_agent?.includes('Firefox') ? 'Firefox' :
                          session.user_agent?.includes('Chrome') ? 'Chrome' :
                          session.user_agent?.includes('Safari') ? 'Safari' : 'Navegador';
            return {
              id: session.id,
              name: `${browser} - ${session.ip_address}`,
              description: new Date(session.last_activity * 1000).toLocaleString(),
            };
          });
          dispatch({ type: "UPDATE_SESSIONS", payload: formattedSessions });
        } else {
          dispatch({ type: "UPDATE_SESSIONS", payload: [] });
        }
      } catch (error) {
        console.error("Error al obtener sesiones:", error);
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    fetchSessions();
  }, [apiCall]);

  // Handler para cerrar sesión
  const handleClose = useCallback(async (sessionId) => {
    try {
      await apiCall(`/sessions/${encodeURIComponent(sessionId)}/delete`, {
        method: 'POST'
      });
      console.log("Sesión eliminada:", sessionId);
      dispatch({ type: "DELETE_SESSION", payload: sessionId });
      alert("Sesión cerrada exitosamente");
    } catch (error) {
      console.error("Error al eliminar sesión:", error);
      alert("Error al eliminar la sesión. Inténtalo de nuevo.");
    }
  }, [apiCall]);

  return (
    // 💡 CORRECCIÓN: Se descomenta y se incluye la etiqueta de apertura del Card
    <Card title="Sesiones Activas" icon={<PowerSettingsNewIcon />}> 
      {state.sessions.length > 0 ? (
        // Se reutiliza el componente List. Se le pasa el handler de cierre.
        <List items={state.sessions} onDelete={handleClose} />
      ) : (
        // No hay elementos
        <p className="text-center text-(--color-text-secondary)">
          No hay sesiones activas.
        </p>
      )}
    </Card> 
  );
};

export default ActiveSessionsCard;