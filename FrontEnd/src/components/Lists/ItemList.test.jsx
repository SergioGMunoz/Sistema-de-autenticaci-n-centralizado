import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import ItemList from "./ItemList";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";

test("renders item name and date", () => {
  const mockDelete = () => {};

  render(
    <AccessibilityProvider>
      <ItemList name="Test Item" date="2025-11-27" onDelete={mockDelete} />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Test Item")).toBeInTheDocument();
  expect(screen.getByText("2025-11-27")).toBeInTheDocument();
});

