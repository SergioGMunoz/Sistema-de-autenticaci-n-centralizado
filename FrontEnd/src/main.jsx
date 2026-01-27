import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './style.css'; // Importar estilos CSS

// IMPORTACIONES CLAVE DE EMOTION
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

// Creamos una caché de Emotion
const emotionCache = createCache({ key: 'emotions' });

// Obtenemos el contenedor raíz
const rootElement = document.getElementById('root');

if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            {/* CLAVE: Envolvemos la App con CacheProvider */}
            <CacheProvider value={emotionCache}>
                <App />
            </CacheProvider>
        </React.StrictMode>,
    );
} else {
    console.error("No se encontró el elemento raíz con id 'root'.");
}