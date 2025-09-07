import { useState } from "react";

type Task = { id: number; text: string };

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text }]);
    setInput("");
  };

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas</h1>

      <div className="flex gap-2 max-w-xl mb-4">
        <input
          type="text"
          className="border rounded-lg p-2 flex-1"
          placeholder="Nueva tarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Agregar
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-slate-600 dark:text-slate-300">No hay tareas</p>
      ) : (
        <ul className="space-y-2" role="list">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2"
            >
              <span>{t.text}</span>
              <button
                onClick={() => removeTask(t.id)}
                className="text-red-600 hover:text-red-700 font-medium"
                aria-label={`Eliminar ${t.text}`}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
