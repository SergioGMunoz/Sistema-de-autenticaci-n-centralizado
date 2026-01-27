import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";
import HistoryCard from "./historyCard";

test("Renders items what it have", () => {
  render(
    <AccessibilityProvider>
      <HistoryCard />
    </AccessibilityProvider>
  );

  // Check if items are rendered
  expect(screen.getByText("Item 1")).toBeInTheDocument();
  expect(screen.getByText("Item 2")).toBeInTheDocument();
});

test('renders card title "Historial"', () => {
  render(
    <AccessibilityProvider>
      <HistoryCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Historial")).toBeInTheDocument();
});

test("remove item from list ", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  const data = {
    history: [
      { id: 1, name: "Item 1", date: "2025-11-27" },
      { id: 2, name: "Item 2", date: "2025-11-26" },
    ],
    profile: { name: "Test User" },
  };
render(
    <AccessibilityProvider>
      <HistoryCard /searching within the Item 1 container
  const item1Container = screen.getByText("Item 1").closest("div").parentElement;
  const deleteButton = item1Container.querySelector("button");
  
  await user.click(deleteButton);

  // Wait for the component to update
  await screen.findByText("Item 2");

  // Verify Item 1 is no longer in the document
  expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
  expect(screen.getByText("Item 2")).toBeInTheDocument();
});

test("filters items when typing in search bar", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  const data = {
    history: [
      { id: 1, name: "React Tutorial", date: "2025-11-27" },
      { id: 2, name: "JavaScript Basics", date: "2025-11-26" },
      { id: 3, name: "React Advanced", date: "2025-11-25" },
    ],
    profile: { name: "Test User" },
  };

  render(
  render(
    <AccessibilityProvider>
      <HistoryCard /n.getByPlaceholderText(/buscar/i);
  await user.type(searchInput, "React");

  // Verify only React items are shown
  expect(screen.getByText("React Tutorial")).toBeInTheDocument();
  expect(screen.getByText("React Advanced")).toBeInTheDocument();
  expect(screen.queryByText("JavaScript Basics")).not.toBeInTheDocument();
});
