import { useState } from "react";

export default function UnitConverter() {
  const [celsius, setCelsius] = useState<string>("");
  const [fahrenheit, setFahrenheit] = useState<string>("");

  const convert = () => {
    const c = parseFloat(celsius);
    if (isNaN(c)) {
      setFahrenheit("");
      return;
    }
    const f = c * 1.8 + 32;
    setFahrenheit(f.toFixed(2)); 
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Conversor de Unidades</h1>

      <div className="flex flex-col gap-4 max-w-sm">
        <div className="flex items-center gap-2">
          <label htmlFor="celsius" className="w-20 font-medium">
            Celsius
          </label>
          <input
            id="celsius"
            type="number"
            className="border rounded-lg p-2 flex-1"
            placeholder="°C"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="fahrenheit" className="w-20 font-medium">
            Fahrenheit
          </label>
          <input
            id="fahrenheit"
            type="text"
            className="border rounded-lg p-2 flex-1 bg-gray-100"
            placeholder="°F"
            value={fahrenheit}
            readOnly
          />
        </div>

        <button
          onClick={convert}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Convertir
        </button>
      </div>
    </div>
  );
}
