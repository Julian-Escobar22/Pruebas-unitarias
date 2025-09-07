import { render, screen, fireEvent } from "@testing-library/react";
import UnitConverter from "./UnitConverter";

describe("UnitConverter", () => {
  test("renderiza el formulario con título e inputs", () => {
    render(<UnitConverter />);
    expect(screen.getByText("Conversor de Unidades")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("°C")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("°F")).toBeInTheDocument();
  });

  test("convierte valores positivos correctamente", () => {
    render(<UnitConverter />);
    const inputC = screen.getByPlaceholderText("°C");
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.change(inputC, { target: { value: "0" } });
    fireEvent.click(button);
    expect(screen.getByPlaceholderText("°F")).toHaveValue("32.00");

    fireEvent.change(inputC, { target: { value: "100" } });
    fireEvent.click(button);
    expect(screen.getByPlaceholderText("°F")).toHaveValue("212.00");
  });

  test("convierte valores negativos correctamente", () => {
    render(<UnitConverter />);
    const inputC = screen.getByPlaceholderText("°C");
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.change(inputC, { target: { value: "-40" } });
    fireEvent.click(button);
    expect(screen.getByPlaceholderText("°F")).toHaveValue("-40.00");
  });

  test("borra Fahrenheit si el input no es válido", () => {
    render(<UnitConverter />);
    const inputC = screen.getByPlaceholderText("°C");
    const button = screen.getByRole("button", { name: /Convertir/i });

    fireEvent.change(inputC, { target: { value: "" } });
    fireEvent.click(button);
    expect(screen.getByPlaceholderText("°F")).toHaveValue("");
  });
});
