type RunResult = { ok: boolean; output: string };

type PyodideLike = {
  runPython: (code: string) => unknown;
  runPythonAsync: (code: string) => Promise<unknown>;
};

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideLike>;
  }
}

let pyodidePromise: Promise<PyodideLike> | null = null;

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

function looksLikeCpp(code: string): boolean {
  return /#include|std::|int\s+main\s*\(/.test(code);
}

function looksLikePython(code: string): boolean {
  if (looksLikeCpp(code)) return false;
  return /print\s*\(|def\s+\w+|for\s+\w+\s+in|if\s+.+:|=\s*[^=]|import\s+|range\s*\(/.test(
    code,
  ) || !/[;{}]/.test(code);
}

/** Tiny offline fallback for print(...) when CDN is slow/blocked. */
function simplePrintFallback(code: string): RunResult | null {
  const lines = code.split(/\r?\n/);
  const out: string[] = [];
  const env: Record<string, string | number> = {};

  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;

    const assign = /^([a-z_][\w]*)\s*=\s*(.+)$/i.exec(line);
    if (assign && !line.includes('==')) {
      const [, name, rhs] = assign;
      const num = Number(rhs);
      if (!Number.isNaN(num) && rhs.trim() !== '') {
        env[name] = num;
      } else {
        const str = /^(['"])(.*)\1$/.exec(rhs.trim());
        env[name] = str ? str[2] : rhs.trim();
      }
      continue;
    }

    const printMatch = /^print\s*\((.*)\)\s*$/.exec(line);
    if (!printMatch) return null;
    let inner = printMatch[1].trim();
    if (!inner) {
      out.push('');
      continue;
    }
    const parts = inner.split(',').map((p) => p.trim());
    const rendered = parts.map((p) => {
      const str = /^(['"])(.*)\1$/.exec(p);
      if (str) return str[2];
      if (p in env) return String(env[p]);
      const n = Number(p);
      if (!Number.isNaN(n) && p !== '') return String(n);
      return p;
    });
    out.push(rendered.join(' '));
  }

  return { ok: true, output: out.length ? out.join('\n') : '(нет вывода)' };
}

async function loadPyodideOnce(): Promise<PyodideLike> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = `${PYODIDE_BASE}pyodide.js`;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Не удалось загрузить Python с CDN'));
          document.head.appendChild(script);
        });
      }
      if (!window.loadPyodide) throw new Error('loadPyodide недоступен');
      return window.loadPyodide({ indexURL: PYODIDE_BASE });
    })();
  }
  return pyodidePromise;
}

export async function runUserCode(code: string): Promise<RunResult> {
  const trimmed = code.trim();
  if (!trimmed) return { ok: false, output: 'Пустой код' };

  if (looksLikeCpp(trimmed)) {
    return {
      ok: false,
      output: 'Консоль запускает Python. C++ здесь только для чтения синтаксиса.',
    };
  }

  if (!looksLikePython(trimmed) && /[;{}]/.test(trimmed)) {
    return {
      ok: false,
      output: 'Похоже, это не Python. Консоль умеет Python.',
    };
  }

  try {
    const pyodide = await loadPyodideOnce();
    pyodide.runPython(`
import sys
from io import StringIO
_mira_out = StringIO()
sys.stdout = _mira_out
sys.stderr = _mira_out
`);
    try {
      await pyodide.runPythonAsync(trimmed);
    } catch (err) {
      const captured = String(pyodide.runPython('_mira_out.getvalue()') ?? '');
      const message = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        output: `${captured}${captured ? '\n' : ''}Ошибка: ${message}`,
      };
    }
    const output = String(pyodide.runPython('_mira_out.getvalue()') ?? '');
    return { ok: true, output: output.length ? output.replace(/\n$/, '') : '(нет вывода)' };
  } catch {
    const fallback = simplePrintFallback(trimmed);
    if (fallback) return fallback;
    return {
      ok: false,
      output: 'Не удалось загрузить интерпретатор. Проверь интернет и попробуй снова.',
    };
  }
}
