import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../contexts/AccessibilityContext";
import { ThemeProvider } from "../contexts/ThemeContext";
import Nav from "./Nav";

test("renders greeting with user name", () => {
  render(
    <AccessibilityProvider>
      <ThemeProvider>
        <Nav />
      </ThemeProvider>
    </AccessibilityProvider>
  );

  expect(screen.getByText(/Hola, Juan/i)).toBeInTheDocument();
});

test('renders logout button with text "Cerrar Sesión"', () => {
  render(
    <AccessibilityProvider>
      <ThemeProvider>
        <Nav />
      </ThemeProvider>
    </AccessibilityProvider>
  );

  expect(screen.getByText("Cerrar Sesión")).toBeInTheDocument();
});
