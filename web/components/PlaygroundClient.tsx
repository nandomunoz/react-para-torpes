"use client";

import { useState } from "react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react";

type Props = {
  code: string;
  css: string;
  title?: string;
  height?: number;
  dependencies?: Record<string, string>;
};

export default function PlaygroundClient({
  code,
  css,
  title,
  height = 320,
  dependencies,
}: Props) {
  // El editor se conecta con CodeSandbox, que ve la IP y pone cookies: solo se carga si se pide.
  const [open, setOpen] = useState(false);

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-line">
      <div className="flex items-center justify-between border-b border-line bg-panel px-3 py-2">
        <span className="font-mono text-xs text-lime">
          ▶ {title ?? "Pruébalo en vivo"}
        </span>
        <span className="text-xs text-muted">Edita el código y mira el resultado</span>
      </div>
      {!open && (
        <div>
          <div className="border-b border-line p-4 text-sm">
            <p className="text-muted">
              El editor en vivo es de CodeSandbox. Al abrirlo, tu navegador se conecta con
              su web, que ve tu dirección IP y puede guardar cookies.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-3 cursor-pointer rounded bg-lime px-3 py-2 font-semibold text-ink"
            >
              Aceptar y abrir el editor
            </button>
          </div>
          <pre
            className="overflow-auto p-4 font-mono text-sm"
            style={{ maxHeight: height }}
            tabIndex={0}
          >
            <code>{code}</code>
          </pre>
        </div>
      )}
      {open && (
        <SandpackProvider
          template="react-ts"
          theme="dark"
          files={{
            "/App.tsx": code,
            "/styles.css": { code: css, hidden: true },
          }}
          customSetup={dependencies ? { dependencies } : undefined}
          options={{ recompileMode: "delayed", recompileDelay: 400 }}
        >
          <SandpackLayout style={{ border: 0, borderRadius: 0 }}>
            <SandpackCodeEditor
              style={{ height, minWidth: 260 }}
              showLineNumbers
              showTabs={false}
            />
            <SandpackPreview
              style={{ height, minWidth: 260 }}
              showOpenInCodeSandbox={false}
            />
          </SandpackLayout>
        </SandpackProvider>
      )}
    </div>
  );
}
