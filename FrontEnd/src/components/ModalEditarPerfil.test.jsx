import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import ModalEditarPerfil from "./ModalEditarPerfil";

test("does not render when isOpen is false", () => {
  const { container } = render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={false}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  expect(container.firstChild).toBeNull();
});

test("renders modal when isOpen is true", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  expect(screen.getByText("Editar Nombre de Usuario")).toBeInTheDocument();
});

test("displays current name in input field", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  expect(input).toHaveValue("Juan");
});

test("updates input value when typing", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "Pedro" } });
  expect(input).toHaveValue("Pedro");
});

test("calls onClose when Cancel button is clicked", () => {
  const onCloseMock = vi.fn();
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={onCloseMock}
      onSave={() => {}}
    />
  );
  const cancelButton = screen.getByText("Cancelar");
  fireEvent.click(cancelButton);
  expect(onCloseMock).toHaveBeenCalledTimes(1);
});

test("calls onClose when clicking outside modal", () => {
  const onCloseMock = vi.fn();
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={onCloseMock}
      onSave={() => {}}
    />
  );
  const overlay = screen.getByRole("dialog");
  fireEvent.click(overlay);
  expect(onCloseMock).toHaveBeenCalledTimes(1);
});

test("does not call onClose when clicking inside modal content", () => {
  const onCloseMock = vi.fn();
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={onCloseMock}
      onSave={() => {}}
    />
  );
  const modalContent = screen.getByText("Editar Nombre de Usuario").parentElement;
  fireEvent.click(modalContent);
  expect(onCloseMock).not.toHaveBeenCalled();
});

test("calls onSave with new name when Save button is clicked", () => {
  const onSaveMock = vi.fn();
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={onSaveMock}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "Pedro" } });
  const saveButton = screen.getByText("Guardar");
  fireEvent.click(saveButton);
  expect(onSaveMock).toHaveBeenCalledWith("Pedro");
});

test("Save button is disabled when name is unchanged", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const saveButton = screen.getByText("Guardar");
  expect(saveButton).toBeDisabled();
});

test("Save button is disabled when name is empty", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "" } });
  const saveButton = screen.getByText("Guardar");
  expect(saveButton).toBeDisabled();
});

test("Save button is disabled when name contains only whitespace", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "   " } });
  const saveButton = screen.getByText("Guardar");
  expect(saveButton).toBeDisabled();
});

test("Save button is enabled when name is changed and not empty", () => {
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "Pedro" } });
  const saveButton = screen.getByText("Guardar");
  expect(saveButton).not.toBeDisabled();
});

test("does not call onSave when name is empty and button is disabled", () => {
  const onSaveMock = vi.fn();
  
  render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={onSaveMock}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  fireEvent.change(input, { target: { value: "" } });
  const saveButton = screen.getByText("Guardar");
  fireEvent.click(saveButton);
  
  expect(onSaveMock).not.toHaveBeenCalled();
});

test("updates input when currentName prop changes", () => {
  const { rerender } = render(
    <ModalEditarPerfil
      currentName="Juan"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  const input = screen.getByLabelText("Nuevo nombre de usuario");
  expect(input).toHaveValue("Juan");
  
  rerender(
    <ModalEditarPerfil
      currentName="Pedro"
      isOpen={true}
      onClose={() => {}}
      onSave={() => {}}
    />
  );
  expect(input).toHaveValue("Pedro");
});
