import { render, screen } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import React from 'react';
import RfidCardDisplay from "../RfidCardDisplay"; 
//
import { AccessibilityProvider } from "../../contexts/AccessibilityContext"; 

// Mock del componente Card, ya que es una dependencia externa.
// Esto evita errores de rendering si Card tiene dependencias o lógica compleja, 
// y nos permite verificar que RfidCardDisplay le pasa las props correctas.
const MockCard = vi.fn(({ title, icon, ariaLabel, children }) => (
  <div data-testid="mock-card">
    <h2 data-testid="card-title">{title}</h2>
    <div data-testid="card-icon">{icon}</div>
    <div data-testid="card-aria-label">{ariaLabel}</div>
    <div data-testid="card-content">{children}</div>
  </div>
));
// Mock del módulo donde está el componente Card, asumiendo que es './Card'
vi.mock('./Card', () => ({
  default: MockCard,
}));


// Componente de wrapper para el rendering que provee los contexts
const renderWithContexts = () => {
  return render(
    // Envuélvelo con AccessibilityProvider, aunque no use props, es parte del entorno.
    <AccessibilityProvider> 
      <RfidCardDisplay />
    </AccessibilityProvider>
  );
};


// --- TEST SUITE ---

test('RfidCardDisplay renderiza correctamente con datos de perfil', () => {
  renderWithContexts();
  
  // Verifica que el componente Card se renderiza y recibe las props correctas
  expect(MockCard).toHaveBeenCalledWith(
    expect.objectContaining({
      title: "Tarjetas RFID vinculadas",
      ariaLabel: "Tarjeta de acceso RFID vinculada al perfil de Juan Pérez", // Verifica el nombre dinámico
    }),
    {}
  );
  
  // Verifica el contenido del cuerpo (el recuadro con el nombre)
  const profileNameDisplay = screen.getByText("Juan Pérez");
  expect(profileNameDisplay).toBeInTheDocument();
  expect(profileNameDisplay).toHaveClass("text-xl font-bold font-heading");
  
  // Verifica la información inferior
  expect(screen.getByText("Datos de la tarjeta")).toBeInTheDocument();
  expect(screen.getByText("(Caducidad: 05/2030)")).toBeInTheDocument();
});


test('RfidCardDisplay usa el nombre de perfil por defecto cuando no hay datos', () => {
  // Los datos del ApiContext son nulos o incompletos
  const mockApiDataMissingProfile = { profile: null };
  renderWithContexts(mockApiDataMissingProfile);

  // Verifica que el componente Card se renderiza con el nombre por defecto en ariaLabel
  expect(MockCard).toHaveBeenCalledWith(
    expect.objectContaining({
      ariaLabel: "Tarjeta de acceso RFID vinculada al perfil de Perfil No Disponible",
  renderWithContexts(
  
  // Verifica que el nombre mostrado es el por defecto
  expect(screen.getByText("Perfil No Disponible")).toBeInTheDocument();
});

test('RfidCardDisplay usa el nombre de perfil por defecto cuando ApiContext es vacío', () => {
    // Los datos del ApiContext están completamente vacíos
    renderWithContexts({}); // Pasar un objeto vacío
renderWithContexts();con el nombre por defecto en ariaLabel
    expect(MockCard).toHaveBeenCalledWith(
        expect.objectContaining({
            ariaLabel: "Tarjeta de acceso RFID vinculada al perfil de Perfil No Disponible",
        }),
        {}
    );

    // 2. Verifica que el nombre mostrado es el por defecto
    expect(screen.getByText("Perfil No Disponible")).toBeInTheDocument();
});