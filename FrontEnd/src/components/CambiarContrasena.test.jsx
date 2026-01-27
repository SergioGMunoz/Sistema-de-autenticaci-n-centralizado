import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import ModalCambiarContrasena from "./CambiarContrasena";

test("does not render when estaVisible is false", () => {
  const { container } = render(
    <ModalCambiarContrasena
      estaVisible={false}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  expect(container.firstChild).toBeNull();
});

test("renders modal when estaVisible is true", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  expect(screen.getByText("Cambiar Contraseña")).toBeInTheDocument();
});

test("renders both password input fields", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  expect(screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)")).toBeInTheDocument();
  expect(screen.getByLabelText("Confirmar Nueva Contraseña")).toBeInTheDocument();
});

test("updates password fields when typing", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password123" } });
  
  expect(newPasswordInput).toHaveValue("password123");
  expect(confirmPasswordInput).toHaveValue("password123");
});

test("calls alCerrar when Cancel button is clicked", () => {
  const alCerrarMock = vi.fn();
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={alCerrarMock}
      alGuardar={() => {}}
    />
  );
  const cancelButton = screen.getByText("Cancelar");
  fireEvent.click(cancelButton);
  expect(alCerrarMock).toHaveBeenCalledTimes(1);
});

test("Cambiar button is disabled when passwords are empty", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const changeButton = screen.getByText("Cambiar");
  expect(changeButton).toBeDisabled();
});

test("Cambiar button is disabled when passwords do not match", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password456" } });
  
  const changeButton = screen.getByText("Cambiar");
  expect(changeButton).toBeDisabled();
});

test("Cambiar button is disabled when password is less than 6 characters", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "12345" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "12345" } });
  
  const changeButton = screen.getByText("Cambiar");
  expect(changeButton).toBeDisabled();
});

test("Cambiar button is enabled when passwords match and are at least 6 characters", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password123" } });
  
  const changeButton = screen.getByText("Cambiar");
  expect(changeButton).not.toBeDisabled();
});

test("calls alGuardar with new password when Cambiar button is clicked with valid data", () => {
  const alGuardarMock = vi.fn();
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={alGuardarMock}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password123" } });
  
  const changeButton = screen.getByText("Cambiar");
  fireEvent.click(changeButton);
  
  expect(alGuardarMock).toHaveBeenCalledWith("password123");
});

test("does not call alGuardar when passwords do not match", () => {
  const alGuardarMock = vi.fn();
  const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={alGuardarMock}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password456" } });
  
  const changeButton = screen.getByText("Cambiar");
  fireEvent.click(changeButton);
  
  expect(alGuardarMock).not.toHaveBeenCalled();
  
  consoleErrorSpy.mockRestore();
});

test("does not call alGuardar when password is too short", () => {
  const alGuardarMock = vi.fn();
  const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={alGuardarMock}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "12345" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "12345" } });
  
  const changeButton = screen.getByText("Cambiar");
  fireEvent.click(changeButton);
  
  expect(alGuardarMock).not.toHaveBeenCalled();
  
  consoleErrorSpy.mockRestore();
});

test("clears input fields when modal is closed and reopened", () => {
  const { rerender } = render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "password123" } });
  fireEvent.change(confirmPasswordInput, { target: { value: "password123" } });
  
  expect(newPasswordInput).toHaveValue("password123");
  expect(confirmPasswordInput).toHaveValue("password123");
  
  // Close modal
  rerender(
    <ModalCambiarContrasena
      estaVisible={false}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  
  // Reopen modal
  rerender(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  
  const newPasswordInputAfter = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInputAfter = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  expect(newPasswordInputAfter).toHaveValue("");
  expect(confirmPasswordInputAfter).toHaveValue("");
});

test("Cambiar button is disabled when passwords contain only whitespace", () => {
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={() => {}}
      alGuardar={() => {}}
    />
  );
  const newPasswordInput = screen.getByLabelText("Nueva Contraseña (mínimo 6 caracteres)");
  const confirmPasswordInput = screen.getByLabelText("Confirmar Nueva Contraseña");
  
  fireEvent.change(newPasswordInput, { target: { value: "      " } });
  fireEvent.change(confirmPasswordInput, { target: { value: "      " } });
  
  const changeButton = screen.getByText("Cambiar");
  expect(changeButton).toBeDisabled();
});

test("does not close modal when clicking inside modal content", () => {
  const alCerrarMock = vi.fn();
  render(
    <ModalCambiarContrasena
      estaVisible={true}
      alCerrar={alCerrarMock}
      alGuardar={() => {}}
    />
  );
  const modalContent = screen.getByText("Cambiar Contraseña").parentElement;
  fireEvent.click(modalContent);
  expect(alCerrarMock).not.toHaveBeenCalled();
});
