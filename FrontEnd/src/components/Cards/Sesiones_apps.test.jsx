import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";
import ActiveSessionsCard from "./Sesiones_apps";

test("renders card title 'Sesiones Activas'", () => {
  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Sesiones Activas")).toBeInTheDocument();
});

test("renders active sessions from context", () => {
  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();
  expect(screen.getByText("GitHub")).toBeInTheDocument();
});

test("renders 'No hay sesiones activas' when sessions list is empty", () => {
  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("No hay sesiones activas.")).toBeInTheDocument();
});

test("closes session when delete button is clicked", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();

  // Find delete button for BlackBoard session
  const blackboardContainer = screen.getByText("BlackBoard").closest("div").parentElement;
  const deleteButton = blackboardContainer.querySelector("button");
  
  await user.click(deleteButton);

  // Verify BlackBoard session is removed
  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();
});

test("handles multiple session deletions", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  // Delete first session
  const firstContainer = screen.getByText("BlackBoard").closest("div").parentElement;
  const firstDeleteButton = firstContainer.querySelector("button");
  await user.click(firstDeleteButton);

  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  
  // Delete second session
  const secondContainer = screen.getByText("ClassLife").closest("div").parentElement;
  const secondDeleteButton = secondContainer.querySelector("button");
  await user.click(secondDeleteButton);

  expect(screen.queryByText("ClassLife")).not.toBeInTheDocument();
  expect(screen.getByText("GitHub")).toBeInTheDocument();
});

test("shows empty message after deleting all sessions", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <ActiveSessionsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();

  // Delete the only session
  const container = screen.getByText("BlackBoard").closest("div").parentElement;
  const deleteButton = container.querySelector("button");
  await user.click(deleteButton);

  // Should show empty message
  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  expect(screen.getByText("No hay sesiones activas.")).toBeInTheDocument();
});
