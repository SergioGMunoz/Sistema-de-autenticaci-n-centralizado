import { useReducer, useEffect, useCallback } from "react";
import Card from "@components/Cards/Card";
import List from "@components/Lists/List";
import { useApi } from "@hooks/useApi";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import CircularProgress from "@mui/material/CircularProgress";

// Definición inicial del estado
const initialState = {
  apps: [],
  loading: true,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "UPDATE_APPS":
      return { ...state, apps: action.payload, loading: false };
    case "DELETE_APP": {
      const newApps = state.apps.filter((app) => app.id !== action.payload);
      return { ...state, apps: newApps };
    }
    default:
      return state;
  }
};

const AuthorizedAppsCard = () => {
  const { apiCall } = useApi();
  const [state, dispatch] = useReducer(reducer, initialState);

  // Cargar apps autorizadas al montar el componente
  useEffect(() => {
    const fetchApps = async () => {
      try {
        dispatch({ type: "SET_LOADING", payload: true });
        const response = await apiCall('/app');
        const apps = response?.data || [];
        dispatch({ type: "UPDATE_APPS", payload: apps });
      } catch (error) {
        console.error("Error al obtener apps autorizadas:", error);
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    fetchApps();
  }, [apiCall]);

  const handleDelete = useCallback(async (id) => {
    try {
      await apiCall(`/app/${id}/revoke`, { method: 'DELETE' });
      console.log("App revocada exitosamente con ID:", id);
      dispatch({ type: "DELETE_APP", payload: id });
      alert("Aplicación revocada exitosamente");
    } catch (error) {
      console.error("Error al revocar app:", error);
      alert("Error al revocar la aplicación. Inténtalo de nuevo.");
    }
  }, [apiCall]);

  if (state.loading) {
    return (
      <Card title="Apps Autorizadas" icon={<VerifiedUserIcon />}>
        <div className="flex justify-center items-center py-8">
          <CircularProgress />
        </div>
      </Card>
    );
  }

  return (
    <Card title="Apps Autorizadas" icon={<VerifiedUserIcon />}>
      {state.apps.length > 0 ? (
        <List items={state.apps} onDelete={handleDelete} showDelete={false} />
      ) : (
        <p className="text-center text-(--color-text-secondary)">
          No hay aplicaciones autorizadas.
        </p>
      )}
    </Card>
  );
};

export default AuthorizedAppsCard;