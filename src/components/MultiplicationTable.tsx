import { useState } from "react";

export default function MultiplicationTable() {
  // estado del input (lo que el usuario va tecleando)
  const [inputValue, setInputValue] = useState<string>("");
  // número confirmado (el que se usó para generar la tabla)
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [table, setTable] = useState<number[]>([]);

  const generateTable = () => {
    const n = parseInt(inputValue, 10);
    if (!Number.isFinite(n)) {
      // si el input no es válido, limpia
      setCurrentNumber(null);
      setTable([]);
      return;
    }
    const result = Array.from({ length: 10 }, (_, i) => (i + 1) * n);
    setCurrentNumber(n);
    setTable(result);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // al cambiar el input, ocultar la tabla previa hasta que confirmen
    setCurrentNumber(null);
    setTable([]);
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Tablas de Multiplicar</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="number"
          inputMode="numeric"
          className="border rounded-lg p-2 w-32"
          placeholder="Número"
          value={inputValue}
          onChange={handleChange}
        />
        <button
          onClick={generateTable}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Generar
        </button>
      </div>

      {currentNumber !== null && table.length > 0 && (
        <div className="bg-gray-100 rounded-lg p-4 shadow">
          <h2 className="text-lg font-semibold mb-2">Tabla del {currentNumber}</h2>
          <ul className="space-y-1">
            {table.map((value, index) => (
              <li key={index} className="text-gray-700">
                {currentNumber} × {index + 1} = {value}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
