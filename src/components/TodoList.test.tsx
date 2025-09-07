import { render, screen, fireEvent, within } from "@testing-library/react";
import TodoList from "./TodoList";

describe("TodoList", () => {
  test("renderiza input y botón, y muestra estado vacío", () => {
    render(<TodoList />);
    expect(screen.getByText("Lista de Tareas")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Nueva tarea")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Agregar/i })).toBeInTheDocument();
    expect(screen.getByText("No hay tareas")).toBeInTheDocument();
  });

  test("agrega una tarea al hacer clic en 'Agregar'", () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText("Nueva tarea");
    const addBtn = screen.getByRole("button", { name: /Agregar/i });

    fireEvent.change(input, { target: { value: "Comprar pan" } });
    fireEvent.click(addBtn);

    expect(screen.queryByText("No hay tareas")).not.toBeInTheDocument();
    expect(screen.getByText("Comprar pan")).toBeInTheDocument();
  });

  test("elimina una tarea al pulsar su botón 'Eliminar'", () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText("Nueva tarea");
    const addBtn = screen.getByRole("button", { name: /Agregar/i });

    // Agregamos dos tareas
    fireEvent.change(input, { target: { value: "Comprar pan" } });
    fireEvent.click(addBtn);
    fireEvent.change(input, { target: { value: "Llamar al médico" } });
    fireEvent.click(addBtn);

    // Ubicamos el <li> de "Comprar pan"
    const taskItem = screen.getByText("Comprar pan").closest("li") as HTMLElement;
    const deleteBtn = within(taskItem).getByRole("button", { name: /Eliminar/i });

    fireEvent.click(deleteBtn);

    expect(screen.queryByText("Comprar pan")).not.toBeInTheDocument();
    // La otra tarea sigue
    expect(screen.getByText("Llamar al médico")).toBeInTheDocument();
  });

  test("muestra varias tareas correctamente", () => {
    render(<TodoList />);
    const input = screen.getByPlaceholderText("Nueva tarea");
    const addBtn = screen.getByRole("button", { name: /Agregar/i });

    const tareas = ["Tarea 1", "Tarea 2", "Tarea 3"];
    for (const t of tareas) {
      fireEvent.change(input, { target: { value: t } });
      fireEvent.click(addBtn);
    }

    tareas.forEach((t) => {
      expect(screen.getByText(t)).toBeInTheDocument();
    });
  });
});
