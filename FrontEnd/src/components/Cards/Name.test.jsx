import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AccessibilityProvider } from "../../contexts/AccessibilityContext";
import EditarPerfilCard from "./Name";

test("renders profile name from context", () => {
  render(
    <AccessibilityProvider>
      <EditarPerfilCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Javier Magariño")).toBeInTheDocument();
  expect(screen.getByText("javier@example.com")).toBeInTheDocument();
});

test("renders default values when no data is provided", () => {
  render(
    <AccessibilityProvider>
      <EditarPerfilCard />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Nombre de Usuario")).toBeInTheDocument();
  expect(screen.getByText("correo@ejemplo.com")).toBeInTheDocument();
});

test("renders email from userEmail prop", () => {
  render(
    <AccessibilityProvider>
      <EditarPerfilCard userEmail="test@example.com" />
    </AccessibilityProvider>
  );

  expect(screen.getByText("Test User")).toBeInTheDocument();
  expect(screen.getByText("test@example.com")).toBeInTheDocument();
});

test("opens modal when edit button is clicked", async () => {
  const userEvent = await import("@testing-library/user-event");
  const user = userEvent.default.setup();

  render(
    <AccessibilityProvider>
      <EditarPerfilCard />
    </AccessibilityProvider>
  );

  // Find and click the edit button
  const editButton = screen.getByRole("button", { name: /editar nombre de perfil/i });
  await user.click(editButton);

  // Verify modal appears (assuming modal has a specific text or element)
  // You may need to adjust this based on your ModalEditarPerfil implementation
  expect(screen.getByRole("dialog")).toBeInTheDocument();
});

test("has correct aria-label for accessibility", () => {
  render(
    <AccessibilityProvider>
      <EditarPerfilCard />
    </AccessibilityProvider>
  );

  const section = screen.getByLabelText(/editar nombre de perfil/i);
  expect(section).toBeInTheDocument();
});

test("edit button has correct aria-label", () => {
  render(
    <AccessibilityProvider>
      <EditarPerfilCard />
    </AccessibilityProvider>
  );

  const editButton = screen.getByRole("button", { name: /editar nombre de perfil/i });
  expect(editButton).toBeInTheDocument();
});
