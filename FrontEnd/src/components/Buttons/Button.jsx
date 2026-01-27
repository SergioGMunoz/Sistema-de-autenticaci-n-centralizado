import React from 'react';
import useSpeak from '@hooks/useSpeak';


const Button = ({ children, onClick, disabled = false, type = "button", style = {}, className = "", ariaLabel }) => {

    // Clases base y estilos Tailwind para el botón principal
    const baseClasses = "w-full p-4 font-bold text-white shadow-xl rounded-[var(--radius-button)] transition duration-300 transform active:scale-95 cursor-pointer disabled:opacity-75";

    // Estilos por defecto basados en el color de acento
    const defaultColorStyle = {
        backgroundColor: 'var(--color-light-accent)',
        fontFamily: 'var(--font-family-heading)',
    };

    // Combina los estilos por defecto con cualquier estilo pasado por props
    const combinedStyle = {
        ...defaultColorStyle,
        ...style
    };

    // Si se pasa className personalizado, usarlo en lugar de baseClasses
    const finalClasses = className || baseClasses;

    return (
        <button
            // Accesibility
            ref={useSpeak()}
            aria-label={ariaLabel}
            // 'children' es el texto o contenido dentro del botón
            // 'type' define si es para enviar formulario ("submit") o una acción normal ("button")
            // 'onClick' es la función que se ejecuta al hacer clic (la acción)
            // 'disabled' inhabilita el botón visual y funcionalmente
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={finalClasses}
            
            // CORRECCIÓN: Si hay className, solo aplicamos los estilos de la prop 'style'.
            // // Si NO hay className, combinamos los estilos por defecto con los de la prop 'style'.
            style={className ? style : combinedStyle}
        >
            {children}
        </button>
    );
};

export default Button;