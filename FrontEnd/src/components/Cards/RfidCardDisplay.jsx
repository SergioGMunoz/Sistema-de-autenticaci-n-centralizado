import React, { useState, useEffect } from "react";
import Card from "./Card";
import { useApi } from "@hooks/useApi";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircularProgress from "@mui/material/CircularProgress";

const RfidCardDisplay = () => {
  const { apiCall } = useApi();
  const [isLoading, setIsLoading] = useState(true);
  const [isMarkingLost, setIsMarkingLost] = useState(false);
  const [cardData, setCardData] = useState(null);

  // Cargar datos de tarjeta al montar el componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await apiCall("/card");
        const card = response?.data?.[0] || null;
        setCardData(card);
      } catch (error) {
        console.error("Error al obtener datos de la tarjeta:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [apiCall]);

  const handleMarkAsLost = async () => {
    if (!cardData?.id) return;

    setIsMarkingLost(true);
    try {
      await apiCall(`/card/${cardData.id}`, {
        method: "PUT",
        data: { lost: true },
      });
      console.log("Tarjeta marcada como perdida");
      setCardData((prev) => ({ ...prev, lost: true }));
    } catch (error) {
      console.error("Error al marcar como perdida:", error);
    } finally {
      setIsMarkingLost(false);
    }
  };

  const handleMarkAsFound = async () => {
    if (!cardData?.id) return;

    setIsMarkingLost(true);
    try {
      await apiCall(`/card/${cardData.id}`, {
        method: "PUT",
        data: { lost: false },
      });
      console.log("Tarjeta marcada como encontrada");
      setCardData((prev) => ({ ...prev, lost: false }));
    } catch (error) {
      console.error("Error al marcar como encontrada:", error);
    } finally {
      setIsMarkingLost(false);
    }
  };

  if (isLoading) {
    return (
      <Card title="Tarjetas RFID vinculadas" icon={<CreditCardIcon />}>
        <div className="flex justify-center items-center py-8">
          <CircularProgress />
        </div>
      </Card>
    );
  }

  if (!cardData) {
    return (
      <Card title="Tarjetas RFID vinculadas" icon={<CreditCardIcon />}>
        <p className="text-center text-(--color-text-secondary)">
          No hay tarjetas vinculadas.
        </p>
      </Card>
    );
  }

  const status = cardData.lost
    ? "Perdida"
    : cardData.active
      ? "Activa"
      : "Inactiva";
  const statusColor = cardData.lost
    ? "text-red-500"
    : cardData.active
      ? "text-green-500"
      : "text-yellow-500";

  return (
    <Card title="Tarjetas RFID vinculadas" icon={<CreditCardIcon />}>
      {/* Tarjeta visual */}
      <div className="flex justify-center my-4 w-full">
        <div
          className="bg-[--color-accent] text-[--color-dark-text] p-8 shadow-xl w-3/4 max-w-xs flex flex-col items-center justify-center text-center gap-2"
          style={{
            paddingTop: "22%",
            paddingBottom: "22%",
            borderRadius: "var(--radius-card)",
            backgroundColor: "var(--color-accent)",
          }}
        >
          <span className="text-xl font-bold font-heading">Tarjeta RFID</span>
          <span className="text-sm font-mono">{cardData.uid}</span>
        </div>
      </div>

      {/* Información inferior */}
      <div className="flex justify-between items-center w-full text-sm mt-4">
        <span className={`text-sm font-body ${statusColor}`}>{status}</span>

        {!cardData.lost ? (
          <button
            onClick={handleMarkAsLost}
            disabled={isMarkingLost}
            className="flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 disabled:opacity-50"
          >
            <ReportProblemIcon fontSize="small" />
            {isMarkingLost ? "Marcando..." : "Marcar perdida"}
          </button>
        ) : (
          <button
            onClick={handleMarkAsFound}
            disabled={isMarkingLost}
            className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-600 rounded hover:bg-green-200 disabled:opacity-50"
          >
            <CheckCircleIcon fontSize="small" />
            {isMarkingLost ? "Marcando..." : "Marcar encontrada"}
          </button>
        )}
      </div>
    </Card>
  );
};

export default RfidCardDisplay;
