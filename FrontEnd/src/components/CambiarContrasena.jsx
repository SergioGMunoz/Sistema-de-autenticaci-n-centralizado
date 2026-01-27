import React, { useState, useEffect } from "react";

function ModalCambiarContrasena({
  estaVisible,
  alCerrar,
  alGuardar,
  isLoading = false,
}) {
  const [passwordNueva, setPaswordNueva] = useState("");
  const [passwordConfirmar, setPaswordConfirmar] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!estaVisible) {
      setPaswordNueva("");
      setPaswordConfirmar("");
      setError("");
    }
  }, [estaVisible]);

  const esValido = () => {
    const tienenValor =
      passwordNueva.trim() !== "" && passwordConfirmar.trim() !== "";
    const coinciden = passwordNueva === passwordConfirmar;
    const esSegura = passwordNueva.length >= 6;
    return tienenValor && coinciden && esSegura && !isLoading;
  };

  const validarYObtenerError = () => {
    if (!passwordNueva.trim() || !passwordConfirmar.trim()) {
      return "Por favor completa ambos campos";
    }
    if (passwordNueva.length < 6) {
      return "La contraseña debe tener al menos 6 caracteres";
    }
    if (passwordNueva !== passwordConfirmar) {
      return "Las contraseñas no coinciden";
    }
    return "";
  };

  const manejarCambio = (e, esConfirmacion = false) => {
    if (esConfirmacion) {
      setPaswordConfirmar(e.target.value);
    } else {
      setPaswordNueva(e.target.value);
    }
    setError("");
  };

  const manejarGuardar = () => {
    const validationError = validarYObtenerError();
    if (validationError) {
      setError(validationError);
      return;
    }
    alGuardar(passwordNueva);
  };

  if (!estaVisible) {
    return null;
  }

  const isSaveDisabled = !esValido();

  return (
    <div
      className="
            fixed inset-0 z-50 flex items-center justify-center 
            bg-black bg-opacity-70 
        "
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-titulo-contrasena"
      onClick={alCerrar}
    >
      <div
        className="
                    bg-[var(--color-secondary)] 
                    p-[var(--spacing-card)] 
                    rounded-[var(--radius-card)] 
                    shadow-2xl 
                    w-11/12 max-w-md 
                    flex 
                    flex-col 
                    gap-4
                    text-[var(--color-text)]
                "
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="modal-titulo-contrasena"
          className="text-[var(--color-dark-text)] text-[var(--font-size-h3)] font-bold mb-2"
        >
          Cambiar Contraseña
        </h3>

        {/* Mensaje de error */}
        {error && (
          <div className="p-2 bg-red-500 bg-opacity-20 border border-red-500 rounded text-red-500 text-sm">
            {error}
          </div>
        )}

        <input
          type="password"
          value={passwordNueva}
          onChange={(e) => manejarCambio(e, false)}
          className="
                        p-3 
                        w-full
                        border 
                        border-[var(--color-primary)]
                        rounded-[var(--radius-button)] 
                        bg-[var(--color-primary)] 
                        text-[var(--color-text)] 
                        focus:outline-none 
                        focus:ring-2 
                        focus:ring-[var(--color-accent)]
                        placeholder-[var(--color-text-secondary)]
                    "
          placeholder="Nueva Contraseña"
          aria-label="Nueva Contraseña (mínimo 6 caracteres)"
        />

        <input
          type="password"
          value={passwordConfirmar}
          onChange={(e) => manejarCambio(e, true)}
          className="
                        p-3 
                        w-full
                        border 
                        border-[var(--color-primary)]
                        rounded-[var(--radius-button)] 
                        bg-[var(--color-primary)] 
                        text-[var(--color-text)] 
                        focus:outline-none 
                        focus:ring-2 
                        focus:ring-[var(--color-accent)]
                        placeholder-[var(--color-text-secondary)]
                    "
          placeholder="Confirmar Nueva Contraseña"
          aria-label="Confirmar Nueva Contraseña"
        />

        <div className="flex justify-end gap-3 mt-2">
          <button
            onClick={alCerrar}
            className="
                            px-4 py-2 
                            rounded-[var(--radius-button)]
                            text-[var(--color-text-secondary)] 
                            bg-transparent 
                            hover:text-[var(--color-text)] 
                            transition-colors 
                        "
          >
            Cancelar
          </button>
          <button
            onClick={manejarGuardar}
            className={`
                            px-4 py-2 
                            rounded-[var(--radius-button)] 
                            text-white 
                            transition-colors 
                            ${
                              isSaveDisabled
                                ? "bg-[var(--color-text-secondary)] opacity-50 cursor-not-allowed"
                                : "bg-[var(--color-accent)] hover:bg-opacity-80"
                            }
                        `}
            disabled={isSaveDisabled}
          >
            {isLoading ? "Guardando..." : "Cambiar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalCambiarContrasena;