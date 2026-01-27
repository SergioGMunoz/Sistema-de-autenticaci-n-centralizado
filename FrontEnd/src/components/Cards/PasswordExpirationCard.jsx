import React, { useState, useEffect } from 'react';
import Card from './Card'; 
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import RefreshIcon from '@mui/icons-material/Refresh';

const PasswordExpirationCard = () => {
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [isExpired, setIsExpired] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const totalDays = 90; // Validez de contraseña: 90 días

  useEffect(() => {
    const fetchPasswordExpiration = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem('token');
        
        if (!token) {
          console.warn("No hay token disponible");
          setDaysRemaining(0);
          return;
        }

        const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
        const response = await fetch(`${baseURL}/me`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const userData = await response.json();
          console.log("Datos del usuario:", userData);
          
          // Intentar obtener password_changed_at de diferentes estructuras posibles
          const passwordChangedAt = userData.data?.password_changed_at || userData.password_changed_at;

          if (passwordChangedAt) {
            // Calcular días transcurridos desde el cambio de contraseña
            const changedDate = new Date(passwordChangedAt);
            const today = new Date();
            const diffTime = today - changedDate;
            const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24)); // Convertir milisegundos a días (1000 se usa para convertir a segundos)

            console.log(`Días transcurridos: ${daysPassed}, Días restantes: ${totalDays - daysPassed}`);

            // Calcular días restantes
            const remaining = totalDays - daysPassed;

            if (remaining <= 0) {
              setIsExpired(true);
              setDaysRemaining(0);
            } else {
              setIsExpired(false);
              setDaysRemaining(remaining);
            }
          } else {
            console.warn("No se encontró password_changed_at en la respuesta");
            setDaysRemaining(0);
          }
        } else {
          console.error("Error en la respuesta:", response.status);
          setDaysRemaining(0);
        }
      } catch (error) {
        console.error("Error al obtener fecha de cambio de contraseña:", error);
        setDaysRemaining(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPasswordExpiration();
  }, []);

  // Lógica Progress bar 
  const progressPercentage = daysRemaining !== null   //si daysRemaining no es null entonces calcula el porcentaje
    ? (daysRemaining / totalDays) * 100 
    : 0;

  const iconStyles = {
    fontSize: '30px',
    color: 'var(--color-text-secondary)',
  };

  if (isLoading) {
    return (
      <Card
        title="Caducidad contraseña"
        icon={<RefreshIcon style={iconStyles} />}
      >
        <div className="flex justify-center items-center py-8">
          <CircularProgress />
        </div>
      </Card>
    );
  }

  return (
    // Usamos el componente RefreshIcon de MUI para el encabezado de la Card
    <Card
      title="Caducidad contraseña"
      icon={<RefreshIcon style={iconStyles} />}
    >
      <div className="flex items-center justify-start w-full gap-4">

        <div className="flex items-center justify-center p-2 rounded-full border border-[--color-text-secondary] cursor-pointer">
          <MoreHorizIcon style={iconStyles} />
        </div>

        {/* Indicador de días y barra */}
        <div className="grow flex flex-col items-start">
          <p className="text-base text-[--color-text] font-body mb-2">
            {isExpired ? (
              <span className="text-red-600 dark:text-red-400 font-semibold">¡Contraseña expirada!</span>
            ) : daysRemaining !== null ? (
              `Restan ${daysRemaining} días`
            ) : (
              'Cargando...'
            )}
          </p>

          {/* Barra de Progreso */}
          <Box sx={{ width: '100%', mt: 1 }}>
            <LinearProgress 
              variant="determinate" 
              value={isExpired ? 100 : progressPercentage}
              sx={{
                height: 8,
                borderRadius: 4,
                backgroundColor: 'var(--color-text-secondary)',
                opacity: 0.3,
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  backgroundColor: isExpired 
                    ? '#dc2626' 
                    : 'var(--color-accent)',
                }
              }}
            />
          </Box>
        </div>
      </div>
    </Card>
  );
};

export default PasswordExpirationCard;