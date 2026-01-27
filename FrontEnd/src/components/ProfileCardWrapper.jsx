// src/Components/Cards/ProfileCardWrapper.jsx (Ruta sugerida)
import React from 'react';

const ProfileCardWrapper = ({ title, subtitle, editButton }) => {
  return (
    // Aplicamos los estilos de tarjeta (fondo, bordes, separación)
    <div className="
        bg-(--color-secondary) 
        text-(--color-text) 
        rounded-(--radius-card) 
        p-(--spacing-card) 
        flex justify-between items-center 
        w-full
        shadow-lg
    ">
        {/* Contenido principal: Nombre y Email */}
        <div className="info-section">
            <h2 className="
                text-(length:--font-size-h2) 
                mb-1
            " style={{ fontFamily: 'var(--font-family-heading)' }}>{title}</h2>
            
            <p className="
                text-base 
                text-(--color-text-secondary)
            ">{subtitle}</p>
        </div>
        
        {/* El botón de edición, pasado como prop */}
        {editButton}
    </div>
  );
};

export default ProfileCardWrapper;