import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../contexts/AccessibilityContext";
import { ThemeProvider } from "../contexts/ThemeContext";
import Home from "./Home";

test("renders navigation component", () => {
  render(
    <AccessibilityProvider>
      <ThemeProvider>
        <Home />
      </ThemeProvider>
    </AccessibilityProvider>
  );

  expect(screen.getByText(/Hola, Test User/i)).toBeInTheDocument();
});

test("renders multiple cards on the page", () => {
  const { container } = render(
    <AccessibilityProvider>
      <ThemeProvider>
        <Home />
      </ThemeProvider>
    </AccessibilityProvider>
  );

  const cardsSection = container.querySelector("section");
  expect(cardsSection).toBeInTheDocument();
});
