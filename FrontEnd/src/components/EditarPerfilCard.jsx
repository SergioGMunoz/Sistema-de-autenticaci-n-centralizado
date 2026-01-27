import React, { useState } from 'react';
import '../CSS/PerfilCard.css'; 
import ModalEditarNombre from './ModalEditarPerfil.jsx'; 

export default function EditarPerfilCard({ nombreInicial, emailInicial }) {
    
    const [nombre, setNombre] = useState(nombreInicial); 
    const [modalAbierta, setModalAbierta] = useState(false); 

    // Abre la modal
    const manejarClickEditar = () => {
        setModalAbierta(true);
    };

    // Cierra la modal
    const manejarCierreModal = () => {
        setModalAbierta(false);
    };

    // Actualiza el nombre y cierra la modal
    const manejarGuardadoNombre = (nuevoNombre) => {
        setNombre(nuevoNombre); 
        setModalAbierta(false); 
        console.log('Nombre guardado:', nuevoNombre);
    };
    
    return (
        <>
            <div className="tarjetaStyle">
                <div className="infoStyle">
                    <h3 className="nombreStyle">{nombre}</h3>
                    <p className="emailStyle">{emailInicial}</p> 
                </div>
                <button 
                    onClick={manejarClickEditar} 
                    className="botonEditarStyle"
                    aria-label="Editar nombre"
                >
                    ✏️
                </button>
            </div>
            
            <ModalEditarNombre
                nombreActual={nombre} 
                estaVisible={modalAbierta}
                alCerrar={manejarCierreModal}
                alGuardar={manejarGuardadoNombre}
            />
        </>
    );
}