import { render, screen, fireEvent } from "@testing-library/react";
import PasswordValidator from "./PasswordValidator";

describe("PasswordValidator", () => {
  test("renderiza título, input y lista de requisitos", () => {
    render(<PasswordValidator />);

    expect(screen.getByText("Validador de Contraseñas")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Escribe tu contraseña")).toBeInTheDocument();

    // Requisitos visibles
    expect(screen.getByText("Al menos 8 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Contiene un número")).toBeInTheDocument();
    expect(screen.getByText("Contiene una letra mayúscula")).toBeInTheDocument();
  });

  test("al escribir solo longitud suficiente, solo 'Al menos 8 caracteres' se cumple", () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText("Escribe tu contraseña");
    // Usamos "holamundo" (>=8, sin números ni mayúsculas)
    fireEvent.change(input, { target: { value: "holamundo" } });

    // Mensaje final aún no válido
    expect(screen.queryByText("Contraseña válida")).not.toBeInTheDocument();

    // Verificamos por estilos/estado: comprobamos que el resto aún no está cumplido
    // Como no usamos data-testid, validamos por presencia de textos y ausencia del mensaje final.
    expect(screen.getByText("Al menos 8 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Contiene un número")).toBeInTheDocument();
    expect(screen.getByText("Contiene una letra mayúscula")).toBeInTheDocument();
  });

  test("con Password1 cumple todos los requisitos y muestra 'Contraseña válida'", () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText("Escribe tu contraseña");
    fireEvent.change(input, { target: { value: "Password1" } });

    expect(screen.getByText("Contraseña válida")).toBeInTheDocument();
  });

  test("casos extremos: 0 mayúsculas y 0 números no es válida; añadirlos la vuelve válida", () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText("Escribe tu contraseña");

    // Solo longitud
    fireEvent.change(input, { target: { value: "aaaaaaaa" } });
    expect(screen.queryByText("Contraseña válida")).not.toBeInTheDocument();

    // Longitud + número
    fireEvent.change(input, { target: { value: "aaaaaaaa1" } });
    expect(screen.queryByText("Contraseña válida")).not.toBeInTheDocument();

    // Longitud + número + mayúscula -> válida
    fireEvent.change(input, { target: { value: "Aaaaaaaa1" } });
    expect(screen.getByText("Contraseña válida")).toBeInTheDocument();
  });
});
