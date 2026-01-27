import React, { useState, useEffect } from "react";

// Iconos de Material UI
import LockPersonIcon from "@mui/icons-material/LockPerson";
import CircularProgress from "@mui/material/CircularProgress";
import ModalCambiarContrasena from "@components/CambiarContrasena";
import useSpeak from "@hooks/useSpeak";
import { useApi } from "@hooks/useApi";

const PerfilContrasenaCard = () => {
    const { apiCall } = useApi();
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [userId, setUserId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Cargar el ID del usuario
    useEffect(() => {
        const fetchUserId = async () => {
            try {
                setIsLoading(true);
                const response = await apiCall("/me");
                const userData = response?.data;
                if (userData?.id) {
                    setUserId(userData.id);
                }
            } catch (error) {
                console.error("Error al obtener datos del usuario:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUserId();
    }, [apiCall]);

    const handleOpenPasswordModal = () => setIsPasswordModalOpen(true);
    const handleClosePasswordModal = () => setIsPasswordModalOpen(false);

    // Para la tarjeta de contraseña, mostrar un patrón genérico
    const hiddenPassword = "••••••••••••";

    // Función para cambiar la contraseña
    const handleSavePassword = async (passwordNueva) => {
        if (!userId) {
            alert("Error: No se pudo obtener el ID del usuario");
            return;
        }

        try {
            setIsSaving(true);
            await apiCall(`/user/${userId}`, {
                method: 'PUT',
                data: { 
                    password: passwordNueva,
                    password_confirmation: passwordNueva
                }
            });
            handleClosePasswordModal();
            alert('Contraseña cambiada exitosamente');
        } catch (error) {
            console.error("Error al actualizar contraseña:", error);
            const errorMessage = error?.response?.data?.errors?.password?.[0] ||
                               error?.response?.data?.message ||
                               "Error al cambiar la contraseña";
            alert(errorMessage);
        } finally {
            setIsSaving(false);
        }
    };

    const editButtonRef = useSpeak();
    const cardRef = useSpeak();

    if (isLoading) {
        return (
            <section 
                className="bg-(--color-secondary) rounded-(--radius-card) p-(--spacing-card) shadow-md"
                ref={cardRef} 
                aria-label="Cargando"
            >
                <div className="flex justify-center items-center py-8">
                    <CircularProgress />
                </div>
            </section>
        );
    }

    return (
        <>
            {/* Tarjeta de contraseña */}
            <section 
                className="bg-(--color-secondary) rounded-(--radius-card) p-(--spacing-card) shadow-md"
                ref={cardRef} 
                aria-label={`Tarjeta de cambiar contraseña`}
            >
                <div className="flex justify-between items-center w-full">
                    {/* Información de la contraseña */}
                    <div className="info-section">
                        <h2 className="text-(length:--font-size-h2) mb-1 text-(--color-text) font-bold" style={{ fontFamily: 'var(--font-family-heading)' }}>
                            Cambiar contraseña
                        </h2>
                        <p className="text-base text-(--color-text-secondary)">
                            {hiddenPassword}
                        </p>
                    </div>

                    {/* Botón de editar */}
                    <button
                        ref={editButtonRef}
                        onClick={handleOpenPasswordModal}
                        aria-label="Cambiar contraseña"
                        className="text-(--color-text-secondary) hover:text-(--color-accent) transition-colors p-2"
                        disabled={isSaving}
                    >
                        <LockPersonIcon />
                    </button>
                </div>
            </section>

            {/* Modal para cambiar contraseña */}
            {isPasswordModalOpen && (
                <ModalCambiarContrasena
                    estaVisible={isPasswordModalOpen}
                    alCerrar={handleClosePasswordModal}
                    alGuardar={handleSavePassword}
                    isLoading={isSaving}
                />
            )}
        </>
    );
};

export default PerfilContrasenaCard;