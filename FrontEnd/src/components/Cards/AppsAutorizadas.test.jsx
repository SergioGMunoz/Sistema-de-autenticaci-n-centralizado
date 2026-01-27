import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";
import AuthorizedAppsCard from "./AppsAutorizadas";

test("renders card title 'Apps Autorizadas'", () => {
  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Apps Autorizadas")).toBeInTheDocument();
});

test("renders authorized apps from context", () => {
  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();
  expect(screen.getByText("GitHub")).toBeInTheDocument();
});

test("renders 'No hay aplicaciones autorizadas' when apps list is empty", () => {
  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("No hay aplicaciones autorizadas.")).toBeInTheDocument();
});

test("removes app when delete button is clicked", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();

  // Find delete button for BlackBoard app
  const blackboardContainer = screen.getByText("BlackBoard").closest("div").parentElement;
  const deleteButton = blackboardContainer.querySelector("button");
  
  await user.click(deleteButton);

  // Verify BlackBoard app is removed
  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  expect(screen.getByText("ClassLife")).toBeInTheDocument();
});

test("handles multiple app deletions", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  // Delete first app
  const firstContainer = screen.getByText("BlackBoard").closest("div").parentElement;
  const firstDeleteButton = firstContainer.querySelector("button");
  await user.click(firstDeleteButton);

  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  
  // Delete second app
  const secondContainer = screen.getByText("ClassLife").closest("div").parentElement;
  const secondDeleteButton = secondContainer.querySelector("button");
  await user.click(secondDeleteButton);

  expect(screen.queryByText("ClassLife")).not.toBeInTheDocument();
  expect(screen.getByText("GitHub")).toBeInTheDocument();
});

test("shows empty message after deleting all apps", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <AuthorizedAppsCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("BlackBoard")).toBeInTheDocument();

  // Delete the only app
  const container = screen.getByText("BlackBoard").closest("div").parentElement;
  const deleteButton = container.querySelector("button");
  await user.click(deleteButton);

  // Should show empty message
  expect(screen.queryByText("BlackBoard")).not.toBeInTheDocument();
  expect(screen.getByText("No hay aplicaciones autorizadas.")).toBeInTheDocument();
});
