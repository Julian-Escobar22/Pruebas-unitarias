// src/components/ClickCounter.test.tsx
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import ClickCounter, { STORAGE_KEY } from "./ClickCounter";

/**
 * Mock de localStorage estable para Jest/JSDOM.
 * - Persistencia en memoria con Map
 * - API compatible: getItem, setItem, removeItem, clear
 * - Restauramos el real al final para no afectar otros tests
 */
let realLocalStorage: Storage;

const makeStorageMock = () => {
  const store = new Map<string, string>();
  const storageLike: Storage = {
    get length() {
      return store.size;
    },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => {
      store.set(String(key), String(value));
    },
    removeItem: (key: string) => {
      store.delete(String(key));
    },
    clear: () => store.clear(),
  } as unknown as Storage;
  return storageLike;
};

beforeAll(() => {
  // Guarda el localStorage real y sustituye por el mock
  realLocalStorage = window.localStorage;
  Object.defineProperty(window, "localStorage", {
    value: makeStorageMock(),
    configurable: true,
  });
});

afterAll(() => {
  // Restaura el localStorage real
  Object.defineProperty(window, "localStorage", {
    value: realLocalStorage,
    configurable: true,
  });
});

beforeEach(() => {
  window.localStorage.clear();
  cleanup();
});

// Helper de matcher robusto con posibles espacios/saltos de línea
const counterText = (n: number) =>
  (content: string) => new RegExp(`Clics:\\s*${n}`, "i").test(content);

describe("ClickCounter", () => {
  test("renderiza y comienza en 0 si no hay valor en localStorage", () => {
    render(<ClickCounter />);
    expect(screen.getByText(/Contador de Clics/i)).toBeInTheDocument();
    expect(screen.getByText(counterText(0))).toBeInTheDocument();
  });

  test("al hacer clic incrementa el contador y guarda en localStorage", () => {
    render(<ClickCounter />);
    const btn = screen.getByRole("button", { name: /Contar/i });

    fireEvent.click(btn);
    expect(screen.getByText(counterText(1))).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("1");

    fireEvent.click(btn);
    expect(screen.getByText(counterText(2))).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe("2");
  });

  test("nuevo render carga el valor guardado (simula recarga)", () => {
    window.localStorage.setItem(STORAGE_KEY, "5");
    render(<ClickCounter />);
    expect(screen.getByText(counterText(5))).toBeInTheDocument();
  });
});
