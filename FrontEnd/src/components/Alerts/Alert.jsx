import React from 'react';
// Varios Iconos dependiendo de caso
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const severityMap = {
    // Configuración para severity="warning"
    warning: {
        Icon: WarningAmberIcon,
        // Usamos el color de advertencia predefinido en tus variables CSS
        color: 'var(--color-warning)',
    },
    // Configuración para severity="error"
    error: {
        Icon: ErrorOutlineIcon,
        // Usamos el color de error predefinido en tus variables CSS
        color: 'var(--color-error)',
    },
    // Se podría añadir más si se necesita (info, success)
};

const Alert = ({ isVisible, title, message, onClose, onConfirm, onVolver, onSeguirAdelante, severity = 'warning' }) => {
    // Si no es visible, no renderizar nada
    if (!isVisible) {
        return null;
    }

    // Obtenemos el Icono y Color según la severidad (o usamos 'warning' como fallback si no se encuentra)
    const alertConfig = severityMap[severity] || severityMap.warning;
    const AlertIcon = alertConfig.Icon;
    const iconColor = alertConfig.color;
    
    // Usar onClose/onConfirm si están presentes, si no usar onVolver/onSeguirAdelante (compatibilidad)
    const handleClose = onClose || onVolver || (() => {});
    const handleConfirm = onConfirm || onSeguirAdelante || (() => {});

    return (
        // Fondo oscuro/semitransparente que cubre toda la pantalla
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">

            {/* Contenedor del modal */}
            <div
                className="mx-4 p-8 rounded-xl shadow-2xl"
                style={{
                    backgroundColor: 'var(--color-secondary)',
                    color: 'var(--color-text)',
                    maxWidth: '500px'
                }}
            >

                {/* Cabecera de la alerta */}
                <div className="text-center mb-6">
                    {/* Ícono dinámico */}
                    <div className="mx-auto w-fit mb-3" style={{ color: iconColor }}>
                        <AlertIcon fontSize="large" />
                    </div>

                    {/* Título de la alerta */}
                    <h2 className="text-xl font-family-heading font-bold" style={{ color: 'var(--color-text)' }}>
                        {title}
                    </h2>
                </div>

                {/* Mensaje opcional */}
                {message && (
                    <p className="text-center mb-8" style={{ color: 'var(--color-text)' }}>
                        {message}
                    </p>
                )}

                {/* Botones */}
                <div className="flex justify-center gap-4">
                    {/* Botón "Volver" */}
                    <button
                        onClick={handleClose}
                        className="px-6 py-2 shadow-md transition-transform duration-200 hover:scale-105"
                        style={{
                            backgroundColor: 'var(--color-text)',
                            color: 'var(--color-secondary)',
                            borderRadius: 'var(--radius-button)',
                        }}
                    >
                        Volver
                    </button>

                    {/* Botón "Seguir adelante" */}
                    <button
                        onClick={handleConfirm}
                        className="px-6 py-2 shadow-md transition-transform duration-200 hover:scale-105"
                        style={{
                            backgroundColor: 'var(--color-text)',
                            color: 'var(--color-secondary)',
                            borderRadius: 'var(--radius-button)',
                        }}
                    >
                        Seguir adelante
                    </button>
                </div>
            </div>
        </div>
    );
};


export default Alert;

