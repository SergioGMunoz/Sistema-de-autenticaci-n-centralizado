import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import App from "./App";

//  API Provider is working
test("ApiProvider is working", () => {
  render(<App />);

  // Verify that the component renders without errors
  expect(screen.getByText(/Iniciar Sesión/i)).toBeInTheDocument();
});
