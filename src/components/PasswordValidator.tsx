import { useMemo, useState } from "react";

export default function PasswordValidator() {
  const [password, setPassword] = useState("");

  const rules = useMemo(() => {
    const lengthOK = password.length >= 8;
    const hasNumber = /\d/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    return { lengthOK, hasNumber, hasUpper };
  }, [password]);

  const allValid = rules.lengthOK && rules.hasNumber && rules.hasUpper;

  return (
    <div className="h-full w-full p-6">
      <h1 className="text-2xl font-bold mb-4">Validador de Contraseñas</h1>

      <div className="max-w-lg space-y-4">
        <label htmlFor="password" className="block font-medium">
          Contraseña
        </label>
        <input
          id="password"
          type="password"
          className="border rounded-lg p-2 w-full"
          placeholder="Escribe tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-describedby="password-rules"
        />

        <div
          id="password-rules"
          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
        >
          <h2 className="text-lg font-semibold mb-2">Requisitos</h2>
          <ul className="space-y-1">
            <RuleItem ok={rules.lengthOK} text="Al menos 8 caracteres" />
            <RuleItem ok={rules.hasNumber} text="Contiene un número" />
            <RuleItem ok={rules.hasUpper} text="Contiene una letra mayúscula" />
          </ul>
        </div>

        {allValid ? (
          <p role="status" className="text-emerald-700 dark:text-emerald-300 font-semibold">
            Contraseña válida
          </p>
        ) : (
          <p className="text-slate-600 dark:text-slate-300">
            Escribe una contraseña que cumpla todos los requisitos.
          </p>
        )}
      </div>
    </div>
  );
}

function RuleItem({ ok, text }: { ok: boolean; text: string }) {
  return (
    <li
      className={`flex items-center gap-2 ${
        ok ? "text-emerald-700 dark:text-emerald-300" : "text-slate-600 dark:text-slate-300"
      }`}
    >
      <span
        aria-hidden
        className={`inline-flex w-4 h-4 rounded-full border ${
          ok
            ? "bg-emerald-500 border-emerald-500"
            : "bg-transparent border-slate-400 dark:border-slate-600"
        }`}
      />
      <span>{text}</span>
    </li>
  );
}
