import React, { useState } from 'react';
import ModalCambiarContrasena from './CambiarContrasena.jsx'; 
// Importamos el CSS de la tarjeta mismo que el nombre
import '../CSS/PerfilCard.css'; 

export default function PerfilContrasenaCard() {
    
    const [modalAbierta, setModalAbierta] = useState(false); 

    // Abre el modal
    const manejarClickCambiar = () => {
        setModalAbierta(true);
    };

    // Cierra el modal
    const manejarCierreModal = () => {
        setModalAbierta(false);
    };

    const manejarGuardadoContrasena = (actual, nueva) => {
        console.log('Intento de cambio de contraseña...');
        console.log('Contraseña actual:', actual);
        console.log('Nueva contraseña:', nueva);
        manejarCierreModal(); 
    };

    return (
        <>

            <div className="tarjetaStyle">
                <div className="infoStyle">
                    <h3 className="nombreStyle">Cambiar contraseña</h3>
                    <p className="emailStyle">************</p> 
                </div>
                <button 
                    onClick={manejarClickCambiar} 
                    className="botonEditarStyle"
                    aria-label="Cambiar contraseña"
                >
                    🔒
                </button>
            </div>
            
            {/* La Modal de Contraseña */}
            <ModalCambiarContrasena
                estaVisible={modalAbierta}
                alCerrar={manejarCierreModal}
                alGuardar={manejarGuardadoContrasena}
            />
        </>
    );
}