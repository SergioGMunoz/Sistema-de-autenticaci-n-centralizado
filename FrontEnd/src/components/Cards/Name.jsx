import { useState, useEffect } from "react";
import EditIcon from "@mui/icons-material/Edit";
import CircularProgress from "@mui/material/CircularProgress";
import ModalEditarPerfil from "@components/ModalEditarPerfil";
import useSpeak from "@hooks/useSpeak";
import { useApi } from "@hooks/useApi";

const EditarPerfilCard = () => {
  const { apiCall } = useApi();
  const [profileData, setProfileData] = useState(null);
  const [userData, setUserData] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);

  // Cargar datos usuario
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userResponse = await apiCall("/me");
        console.log("Respuesta de /me:", userResponse);
        const user = userResponse?.data;

        if (!user?.id) {
          throw new Error("No se pudo obtener los datos del usuario");
        }
        setUserData(user);

        const profileResponse = await apiCall(`/profile`);

        console.log("Respuesta de /profile:", profileResponse);
        const profile = profileResponse?.data?.[0] || {};
        setProfileData(profile);
      } catch (error) {
        console.error("Error al obtener el perfil:", error);
      } finally {
        setInitialLoading(false);
      }
    };

    fetchProfile();
  }, [apiCall]);

  // 1. Lógica para el modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // Obtener datos del perfil
  const name = profileData?.name || "Nombre de Usuario";
  const email = userData?.email || "correo@ejemplo.com";

  const handleSave = async (newName) => {
    try {
      setIsSaving(true);

      if (!userData?.id) {
        throw new Error("ID de usuario no disponible");
      }

      await apiCall(`/profile/${profileData.id}`, {
        method: "PUT",
        data: { name: newName },
      });
      console.log(` Nombre actualizado: ${newName}`);
      // Actualizar el estado local con todos los datos pero con el nuevo nombre
      setProfileData((prev) => ({ ...prev, name: newName }));
      handleCloseModal();
    } catch (error) {
      console.error("Error al actualizar perfil:", error);
      alert("Error al guardar el nombre. Inténtalo de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

  const editButtonRef = useSpeak();
  const cardRef = useSpeak();

  if (initialLoading) {
    return (
      <section
        className="bg-(--color-secondary) rounded-(--radius-card) p-(--spacing-card) shadow-md"
        ref={cardRef}
        aria-label="Cargando perfil"
      >
        <div className="flex justify-center items-center py-8">
          <CircularProgress />
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="bg-(--color-secondary) rounded-(--radius-card) p-(--spacing-card) shadow-md"
        ref={cardRef}
        aria-label={`Tarjeta de perfil de ${name}, correo: ${email}`}
      >
        <div className="flex justify-between items-center w-full">
          {/* Información del perfil */}
          <div className="info-section">
            <h2
              className="text-(length:--font-size-h2) mb-1 text-(--color-text) font-bold"
              style={{ fontFamily: "var(--font-family-heading)" }}
            >
              {name}
            </h2>
            <p className="text-base text-(--color-text-secondary)">{email}</p>
          </div>

          {/* Botón de editar */}
          <button
            ref={editButtonRef}
            onClick={handleOpenModal}
            aria-label="Editar nombre de perfil"
            className="text-(--color-text-secondary) hover:text-(--color-accent) transition-colors p-2"
            disabled={isSaving || initialLoading}
          >
            <EditIcon />
          </button>
        </div>
      </section>

      {isModalOpen && (
        <ModalEditarPerfil
          currentName={name}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          isLoading={isSaving}
          modalTitle="Editar Nombre de Usuario"
          inputPlaceholder="Introduce el nuevo nombre"
        />
      )}
    </>
  );
};

export default EditarPerfilCard;
