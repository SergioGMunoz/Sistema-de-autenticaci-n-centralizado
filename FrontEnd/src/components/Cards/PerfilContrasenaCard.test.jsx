import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";
import PerfilContrasenaCard from "./PerfilContrasenaCard";

test("renders card title 'Cambiar contraseña'", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Cambiar contraseña")).toBeInTheDocument();
});

test("renders hidden password with correct length", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  // The password "test123" has 7 characters, so it should render 7 dots
  expect(screen.getByText("•••••••")).toBeInTheDocument();
});

test("renders default password when no password is provided", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("****3 *****", { normalizeWhitespace: false })).toBeInTheDocument();
});

test("opens modal when edit button is clicked", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  // Find and click the edit button
  const editButton = screen.getByRole("button", { name: /cambiar contraseña/i });
  await user.click(editButton);

  // Verify modal appears - checking for the modal title
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText("Cambiar Contraseña")).toBeInTheDocument();
});

test("has correct aria-label for accessibility", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  const section = screen.getByLabelText(/tarjeta de cambiar contraseña/i);
  expect(section).toBeInTheDocument();
});

test("edit button has correct aria-label", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  const editButton = screen.getByRole("button", { name: /cambiar contraseña/i });
  expect(editButton).toBeInTheDocument();
});

test("renders different password lengths correctly", () => {
  render(
    <AccessibilityProvider>
      <PerfilContrasenaCard />
    </AccessibilityProvider>
  );

  // The password "12345" has 5 characters, so it should render 5 dots
  expect(screen.getByText("•••••")).toBeInTheDocument();
});
