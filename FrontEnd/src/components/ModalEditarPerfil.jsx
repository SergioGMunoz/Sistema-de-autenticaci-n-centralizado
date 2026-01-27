import React, { useState, useEffect } from 'react';
import '../CSS/ModalEditarNombre.css'; 

export default function ModalEditarPerfil({ currentName, isOpen, onClose, onSave, isLoading = false, modalTitle = "Editar", inputPlaceholder = "Nuevo valor" }) { 
    const [temporalValue, setTemporalValue] = useState(currentName);
    
    useEffect(() => {
        setTemporalValue(currentName);
    }, [currentName]);
    
    if (!isOpen) {
        return null;
    }

    const manejarCambio = (e) => {
        setTemporalValue(e.target.value);
    };

    const manejarGuardar = () => {
        if (!temporalValue.trim()) {
             console.error("El valor no puede estar vacío.");
             return; 
        }
        onSave(temporalValue); 
    };
    const isSaveDisabled = !temporalValue.trim() || isLoading;

    return (
        <div 
            className="
                fixed inset-0 z-50 flex items-center justify-center 
                bg-black bg-opacity-70 
            " 
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="modal-titulo"
            onClick={onClose}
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
                    id="modal-titulo" 
                    className="text-[var(--color-dark-text)] text-[var(--font-size-h3)] font-bold mb-2"
                >
                    {modalTitle}
                </h3>
                
                <input
                    type="text"
                    value={temporalValue}
                    onChange={manejarCambio}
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
                    aria-label={inputPlaceholder}
                    placeholder={inputPlaceholder}
                />

                <div className="flex justify-end gap-3 mt-2">
                    <button 
                        onClick={onClose} 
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
                            ${isSaveDisabled 
                                ? 'bg-[var(--color-text-secondary)] opacity-50 cursor-not-allowed' 
                                : 'bg-[var(--color-accent)] hover:bg-opacity-80'
                            }
                        `}
                        disabled={isSaveDisabled}
                    >
                        {isLoading ? 'Guardando...' : 'Guardar'}
                    </button>
                </div>
            </div>
        </div>
    );
}