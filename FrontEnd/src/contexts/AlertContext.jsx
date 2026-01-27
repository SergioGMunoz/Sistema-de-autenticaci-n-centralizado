import React, { createContext, useContext, useState } from 'react';
import Alert from '../components/Alerts/Alert.jsx';

// Crea el Contexto
const AlertContext = createContext();

// Hook personalizado para usar el contexto fácilmente
export const useAlert = () => useContext(AlertContext);

// Define el Provider
export const AlertProvider = ({ children }) => {
    // Estado del modal
    const [alertState, setAlertState] = useState({
        isVisible: false,
        title: '',
        message: '',
        onConfirm: () => {},
        onClose: () => handleClose(), // Por defecto, usa la función de cierre del proveedor
    });

    // Función para mostrar la alerta
    const showAlert = ({ title, message, onConfirm = () => {} }) => {
        return new Promise((resolve) => {
             // Definimos una función de cierre que resuelve la promesa con FALSE (cancelado)
            const handleClose = () => {
                setAlertState(prev => ({ ...prev, isVisible: false }));
                resolve(false); 
            };
            
            // Definimos una función de confirmación que resuelve la promesa con TRUE (confirmado)
            const handleConfirm = () => {
                setAlertState(prev => ({ ...prev, isVisible: false }));
                onConfirm(); // Ejecuta la función opcional del usuario
                resolve(true); 
            };

            setAlertState({
                isVisible: true,
                title,
                message,
                onClose: handleClose,
                onConfirm: handleConfirm,
            });
        });
    };

    const value = {
        showAlert,
    };

    return (
        <AlertContext.Provider value={value}>
            {children}
            {/* Renderiza el Alert fuera del flujo de children, para que siempre esté disponible */}
            <Alert
                isVisible={alertState.isVisible}
                title={alertState.title}
                message={alertState.message}
                onClose={alertState.onClose}
                onConfirm={alertState.onConfirm}
            />
        </AlertContext.Provider>
    );
};