import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import Card from "./Card";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";

test("renders card with title", () => {
  render(
    <AccessibilityProvider>
      <Card title="Test Card" icon={<span>🔥</span>}>
        <p>Card content</p>
      </Card>
    </AccessibilityProvider>
  );
  expect(screen.getByText("Test Card")).toBeInTheDocument();
});

test("renders children content inside card", () => {
  render(
    <AccessibilityProvider>
      <Card title="Test Card" icon={<span>🔥</span>}>
        <p>Test Content</p>
      </Card>
    </AccessibilityProvider>
  );
  expect(screen.getByText("Test Content")).toBeInTheDocument();
});
