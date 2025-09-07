import { useState } from "react";

const STORAGE_KEY = "clickCounter:value";

export default function ClickCounter() {
  // Lee localStorage una sola vez, antes del primer render
  const [count, setCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const n = raw !== null ? parseInt(raw, 10) : 0;
      return Number.isFinite(n) ? n : 0;
    } catch {
      return 0;
    }
  });

  const handleClick = () => {
    const next = count + 1;
    setCount(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next)); // persistencia sincrónica
    } catch {
      // ignorar
    }
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Contador de Clics</h1>

      <div className="flex items-center gap-3">
        <button
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Contar
        </button>

        <p aria-live="polite" className="text-lg font-semibold">
          Clics: {count}
        </p>
      </div>
    </div>
  );
}

export { STORAGE_KEY };
