import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import Accessibility from "./Accessibility";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";

test("renders accessibility button", () => {
  render(
    <AccessibilityProvider>
      <Accessibility />
    </AccessibilityProvider>
  );
  
  const button = screen.getByRole("button");
  expect(button).toBeInTheDocument();
});
