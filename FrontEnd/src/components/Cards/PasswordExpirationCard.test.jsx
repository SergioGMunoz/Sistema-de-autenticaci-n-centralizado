import { render, screen } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import React from 'react';
import PasswordExpirationCard from "../PasswordExpirationCard"; 

// --- MOCKS DE DEPENDENCIAS ---

const MockCard = vi.fn(({ title, icon, children }) => (
  <div data-testid="mock-card">
    <h2 data-testid="card-title">{title}</h2>
    <div data-testid="card-icon">{icon}</div>
    <div data-testid="card-content">{children}</div>
  </div>
));
vi.mock('./Card', () => ({
  default: MockCard,
}));

// Mocks para los íconos de Material UI
// Usaremos mocks para poder verificar su presencia y evitar errores de rendering de íconos reales.
const MockRefreshIcon = vi.fn(() => <svg data-testid="RefreshIcon-mock" />);
const MockMoreHorizIcon = vi.fn(() => <svg data-testid="MoreHorizIcon-mock" />);

// Simula los módulos de los íconos
vi.mock('@mui/icons-material/Refresh', () => ({ default: MockRefreshIcon }));
vi.mock('@mui/icons-material/MoreHoriz', () => ({ default: MockMoreHorizIcon }));


// --- TEST SUITE ---

test('PasswordExpirationCard renderiza y pasa props correctas al componente Card', () => {
  render(<PasswordExpirationCard />);
  
  // Verifica que el MockCard fue llamado
  expect(MockCard).toHaveBeenCalled();

  // Verifica que el Card recibe el título correcto
  expect(MockCard).toHaveBeenCalledWith(
    expect.objectContaining({
      title: "Caducidad contraseña",
    }),
    {}
  );
  
  // Verifica que el ícono de refresco fue pasado como prop
  // La prop 'icon' debe contener el componente mockeado.
  const cardProps = MockCard.mock.calls[0][0]; // Obtiene las props del primer llamado
  expect(cardProps.icon).toBeDefined();
  
  // Opcional: Verifica que el ícono de refresco se renderiza dentro del Card
  expect(screen.getByTestId('RefreshIcon-mock')).toBeInTheDocument();
});

test('Muestra el indicador de días restantes correcto', () => {
  render(<PasswordExpirationCard />);
  
  // El valor hardcodeado es '5'
  expect(screen.getByText(/Restan 5 días/i)).toBeInTheDocument();
});

test('Renderiza el ícono de "Más opciones"', () => {
  render(<PasswordExpirationCard />);
  
  // Verifica que el ícono MoreHorizIcon mockeado se ha renderizado en el cuerpo
  expect(screen.getByTestId('MoreHorizIcon-mock')).toBeInTheDocument();
});

test('Calcula y aplica el ancho de la barra de progreso correctamente', () => {
  render(<PasswordExpirationCard />);
  
  // daysRemaining = 5, totalDays = 30
  // progressPercentage = (5 / 30) * 100 = 16.6666%
  
  // Busca el div interior de la barra de progreso, que tiene el estilo dinámico
  const progressBar = screen.getByRole('progressbar'); 
  // Nota: Aunque el componente no tiene role="progressbar", se puede buscar 
  // por la clase o estructura. 
  
  const progressDiv = screen.getByRole('progressbar', { hidden: true }) || screen.getByText('Restan 5 días').closest('div').nextSibling.firstChild.firstChild;

  // El test debe verificar el valor del estilo "width"
  const expectedWidthStart = "16.6666"; 
  
  // Obtiene el estilo computado (o inline) del elemento
  const style = progressDiv.style.width; 
  
  // Verifica que el ancho empieza con 16.6666, lo cual es la fracción correcta
  expect(style).toMatch(new RegExp(`^${expectedWidthStart}`));
});