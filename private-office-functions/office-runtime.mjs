// server/orchestrator.ts
import { randomUUID as randomUUID3 } from "node:crypto";

// server/providers.ts
import { randomUUID } from "node:crypto";

// server/store.ts
import { homedir } from "node:os";
var HISTORY_LIMIT = 20;
function defaultSettings(providers) {
  const image = providers.find((p) => p.kind === "openai" && resolveKey(p));
  return {
    workspace: process.env.OFFICE_WORKSPACE || homedir(),
    autoApprove: false,
    imageProviderId: image?.id ?? "",
    imageModel: ""
  };
}
function resolveKey(provider) {
  if (provider.apiKey) return provider.apiKey;
  if (provider.apiKeyEnv) return process.env[provider.apiKeyEnv] || void 0;
  return void 0;
}
function publicProvider(provider) {
  const rest = { ...provider };
  delete rest.apiKey;
  return { ...rest, hasKey: Boolean(resolveKey(provider)) };
}
function publicOffice(office) {
  return { ...structuredClone(office), providers: office.providers.map(publicProvider) };
}
var History = class {
  map = /* @__PURE__ */ new Map();
  get(agentId) {
    return [...this.map.get(agentId) ?? []];
  }
  push(agentId, ...messages) {
    const list = [...this.map.get(agentId) ?? [], ...messages];
    this.map.set(agentId, list.slice(-HISTORY_LIMIT));
  }
  reset(agentId) {
    if (agentId) this.map.delete(agentId);
    else this.map.clear();
  }
};

// server/providers.ts
async function* parseSSE(stream) {
  const decoder = new TextDecoder();
  let buffer = "";
  let event;
  let data = [];
  const flush = () => {
    if (data.length === 0) {
      event = void 0;
      return null;
    }
    const msg = { data: data.join("\n") };
    if (event) msg.event = event;
    event = void 0;
    data = [];
    return msg;
  };
  const handleLine = (line) => {
    if (line === "") return flush();
    if (line.startsWith(":")) return null;
    const idx = line.indexOf(":");
    const field = idx === -1 ? line : line.slice(0, idx);
    let value = idx === -1 ? "" : line.slice(idx + 1);
    if (value.startsWith(" ")) value = value.slice(1);
    if (field === "event") event = value;
    else if (field === "data") data.push(value);
    return null;
  };
  for await (const chunk of stream) {
    buffer += typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
    let nl;
    while ((nl = buffer.search(/\r\n|\r|\n/)) !== -1) {
      const line = buffer.slice(0, nl);
      const sepLen = buffer[nl] === "\r" && buffer[nl + 1] === "\n" ? 2 : 1;
      if (buffer[nl] === "\r" && nl + 1 === buffer.length) break;
      buffer = buffer.slice(nl + sepLen);
      const msg = handleLine(line);
      if (msg) yield msg;
    }
  }
  buffer += decoder.decode();
  if (buffer) {
    for (const line of buffer.split(/\r\n|\r|\n/)) {
      const msg = handleLine(line);
      if (msg) yield msg;
    }
  }
  const last = flush();
  if (last) yield last;
}
async function post(url, headers, body, signal) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal
  });
  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${text.slice(0, 300)}`);
  }
  return res.body;
}
function parseInput(raw) {
  try {
    const v = JSON.parse(raw || "{}");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
function toAnthropicMessages(messages) {
  const out = [];
  for (const m of messages) {
    if (m.role === "tool") {
      const block = { type: "tool_result", tool_use_id: m.toolCallId, content: m.content, ...m.isError ? { is_error: true } : {} };
      const last = out[out.length - 1];
      if (last && last.role === "user" && Array.isArray(last.content)) last.content.push(block);
      else out.push({ role: "user", content: [block] });
    } else if (m.role === "assistant" && m.toolCalls?.length) {
      const blocks = m.content ? [{ type: "text", text: m.content }] : [];
      for (const c of m.toolCalls) blocks.push({ type: "tool_use", id: c.id, name: c.name, input: parseInput(c.arguments) });
      out.push({ role: "assistant", content: blocks });
    } else {
      out.push({ role: m.role, content: m.content });
    }
  }
  return out;
}
async function* streamAnthropic(req) {
  const key = resolveKey(req.provider);
  if (!key) throw new Error(`Falta la API key del provider "${req.provider.name}"`);
  const base = (req.provider.baseUrl || "https://api.anthropic.com").replace(/\/+$/, "");
  const tools = req.tools?.length ? { tools: req.tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.parameters })) } : {};
  const body = await post(
    `${base}/v1/messages`,
    { "x-api-key": key, "anthropic-version": "2023-06-01" },
    { model: req.model, system: req.system, messages: toAnthropicMessages(req.messages), max_tokens: req.tools?.length ? 8192 : 4096, stream: true, ...tools },
    req.signal
  );
  let input = 0;
  let output = 0;
  const blocks = /* @__PURE__ */ new Map();
  for await (const msg of parseSSE(body)) {
    let payload;
    try {
      payload = JSON.parse(msg.data);
    } catch {
      continue;
    }
    switch (payload.type) {
      case "message_start":
        input = payload.message?.usage?.input_tokens ?? input;
        output = payload.message?.usage?.output_tokens ?? output;
        break;
      case "content_block_start":
        if (payload.content_block?.type === "tool_use") {
          blocks.set(payload.index, {
            id: payload.content_block.id || `toolu_${randomUUID()}`,
            name: payload.content_block.name ?? "",
            arguments: ""
          });
        }
        break;
      case "content_block_delta":
        if (typeof payload.delta?.text === "string") yield { text: payload.delta.text };
        else if (payload.delta?.type === "input_json_delta") {
          const block = blocks.get(payload.index);
          if (block && typeof payload.delta.partial_json === "string") block.arguments += payload.delta.partial_json;
        }
        break;
      case "message_delta":
        output = payload.usage?.output_tokens ?? output;
        break;
      case "error":
        throw new Error(`Anthropic: ${payload.error?.message ?? msg.data.slice(0, 300)}`);
    }
  }
  if (blocks.size > 0) {
    yield { toolCalls: [...blocks.entries()].sort((a, b) => a[0] - b[0]).map(([, c]) => ({ ...c, arguments: c.arguments || "{}" })) };
  }
  yield { usage: { input, output } };
}
function toOpenAIMessages(system, messages) {
  const out = [{ role: "system", content: system }];
  for (const m of messages) {
    if (m.role === "tool") out.push({ role: "tool", tool_call_id: m.toolCallId, content: m.content });
    else if (m.role === "assistant" && m.toolCalls?.length) {
      out.push({
        role: "assistant",
        content: m.content || null,
        tool_calls: m.toolCalls.map((c) => ({ id: c.id, type: "function", function: { name: c.name, arguments: c.arguments } }))
      });
    } else out.push({ role: m.role, content: m.content });
  }
  return out;
}
var OpenAIToolCallAccumulator = class {
  calls = [];
  byIndex = /* @__PURE__ */ new Map();
  last;
  push(deltas) {
    if (!Array.isArray(deltas)) return;
    for (const d of deltas) {
      if (!d || typeof d !== "object") continue;
      let call;
      if (typeof d.index === "number") call = this.byIndex.get(d.index);
      else if (d.id) call = this.calls.find((c) => c.id === d.id);
      else call = this.last;
      if (!call) {
        call = { id: "", name: "", arguments: "" };
        this.calls.push(call);
        if (typeof d.index === "number") this.byIndex.set(d.index, call);
      }
      if (typeof d.id === "string" && d.id) call.id = d.id;
      const fn = d.function;
      if (fn && typeof fn.name === "string" && fn.name && !call.name) call.name = fn.name;
      if (fn && typeof fn.arguments === "string") call.arguments += fn.arguments;
      else if (fn && fn.arguments && typeof fn.arguments === "object") call.arguments += JSON.stringify(fn.arguments);
      this.last = call;
    }
  }
  result() {
    return this.calls.filter((c) => c.name).map((c) => ({ ...c, id: c.id || `call_${randomUUID()}` }));
  }
};
async function* streamOpenAI(req) {
  const key = resolveKey(req.provider);
  const base = (req.provider.baseUrl || "https://api.openai.com/v1").replace(/\/+$/, "");
  const headers = key ? { authorization: `Bearer ${key}` } : {};
  const tools = req.tools?.length ? {
    tools: req.tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description, parameters: t.parameters } }))
  } : {};
  const body = await post(
    `${base}/chat/completions`,
    headers,
    {
      model: req.model,
      messages: toOpenAIMessages(req.system, req.messages),
      stream: true,
      stream_options: { include_usage: true },
      ...tools
    },
    req.signal
  );
  let usage;
  const acc = new OpenAIToolCallAccumulator();
  for await (const msg of parseSSE(body)) {
    if (msg.data === "[DONE]") break;
    let payload;
    try {
      payload = JSON.parse(msg.data);
    } catch {
      continue;
    }
    if (payload.error) throw new Error(`OpenAI: ${payload.error.message ?? msg.data.slice(0, 300)}`);
    const delta = payload.choices?.[0]?.delta;
    const text = delta?.content;
    if (typeof text === "string" && text) yield { text };
    if (delta?.tool_calls) acc.push(delta.tool_calls);
    if (payload.usage) {
      usage = { input: payload.usage.prompt_tokens ?? 0, output: payload.usage.completion_tokens ?? 0 };
    }
  }
  const toolCalls = acc.result();
  if (toolCalls.length) yield { toolCalls };
  if (usage) yield { usage };
}
function demoReply(_system, messages) {
  const last = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  return "\u05DE\u05E6\u05D1 \u05D4\u05D3\u05D2\u05DE\u05D4 \u05D1\u05DC\u05D1\u05D3. \u05D4\u05D1\u05E7\u05E9\u05D4: " + last.slice(0, 200) + "\n\n\u05D6\u05D5 \u05EA\u05D2\u05D5\u05D1\u05EA \u05D4\u05D3\u05D2\u05DE\u05D4 \u05E7\u05D1\u05D5\u05E2\u05D4. \u05DC\u05D0 \u05D1\u05D5\u05E6\u05E2\u05D5 \u05DE\u05D7\u05E7\u05E8, \u05DB\u05EA\u05D9\u05D1\u05D4 \u05D0\u05D5 \u05E4\u05E2\u05D5\u05DC\u05D4 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9\u05EA. \u05E0\u05D3\u05E8\u05E9 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05E0\u05D5\u05E2 AI. \u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA \u05D4\u05E1\u05D5\u05E9\u05D9\u05D0\u05DC \u05D0\u05D9\u05E0\u05DD \u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD.";
}
async function* streamDemo(req) {
  const plain = req.messages.filter((m) => m.role !== "tool");
  const text = demoReply(req.system, plain);
  const parts = text.match(/\S+\s*/g) ?? [text];
  for (let i = 0; i < parts.length; i += 2) {
    if (req.signal?.aborted) throw new Error("Cancelado");
    await new Promise((r) => setTimeout(r, 40));
    yield { text: parts.slice(i, i + 2).join("") };
  }
  const input = Math.ceil((req.system.length + req.messages.reduce((n, m) => n + m.content.length, 0)) / 4);
  yield { usage: { input, output: Math.ceil(text.length / 4) } };
}
function streamChat(req) {
  switch (req.provider.kind) {
    case "anthropic":
      return streamAnthropic(req);
    case "openai":
      return streamOpenAI(req);
    case "demo":
      return streamDemo(req);
    default:
      throw new Error(`Provider desconocido: ${String(req.provider.kind)}`);
  }
}

// server/tools.ts
import { spawn } from "node:child_process";
import { randomUUID as randomUUID2 } from "node:crypto";
import { mkdir, readdir, readFile, realpath, stat, writeFile } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
var TOOL_NAMES = ["list_dir", "read_file", "search", "write_file", "edit_file", "run_command"];
var READ_TOOLS = /* @__PURE__ */ new Set(["list_dir", "read_file", "search"]);
var MODEL_OUTPUT_LIMIT = 2e4;
var EVENT_OUTPUT_LIMIT = 4e3;
var COMMAND_TIMEOUT_MS = 12e4;
var PERMISSION_TIMEOUT_MS = 10 * 6e4;
var DENIED_MESSAGE = "El usuario deneg\xF3 esta acci\xF3n.";
var READ_MAX_LINES = 2e3;
var READ_MAX_BYTES = 100 * 1024;
var READ_MAX_FILE = 20 * 1024 * 1024;
var SEARCH_MAX_MATCHES = 200;
var SEARCH_MAX_FILES = 2e4;
var SEARCH_MAX_FILE = 2 * 1024 * 1024;
var SEARCH_IGNORE = /* @__PURE__ */ new Set(["node_modules", ".git", "dist"]);
var LIST_MAX_ENTRIES = 1e3;
var str = (description) => ({ type: "string", description });
var int = (description) => ({ type: "integer", description });
var schema = (properties, required) => ({
  type: "object",
  properties,
  required,
  additionalProperties: false
});
var TOOL_SPECS = [
  {
    name: "list_dir",
    description: "Lista los archivos y carpetas de un directorio. Las carpetas terminan en /.",
    parameters: schema({ path: str('Directorio, relativo al workspace o absoluto. Us\xE1 "." para el workspace.') }, ["path"])
  },
  {
    name: "read_file",
    description: `Lee un archivo de texto con los n\xFAmeros de l\xEDnea. M\xE1ximo ${READ_MAX_LINES} l\xEDneas o 100 KB por llamada; us\xE1 offset y limit para archivos largos.`,
    parameters: schema(
      {
        path: str("Archivo, relativo al workspace o absoluto."),
        offset: int("L\xEDnea desde la que leer, empezando en 1."),
        limit: int(`Cantidad de l\xEDneas a leer (m\xE1ximo ${READ_MAX_LINES}).`)
      },
      ["path"]
    )
  },
  {
    name: "search",
    description: `Busca una expresi\xF3n regular en los archivos de texto bajo una carpeta, recursivo (ignora node_modules, .git y dist). Devuelve hasta ${SEARCH_MAX_MATCHES} coincidencias como ruta:l\xEDnea: texto.`,
    parameters: schema(
      {
        pattern: str("Expresi\xF3n regular de JavaScript."),
        path: str("Carpeta o archivo donde buscar. Default: el workspace.")
      },
      ["pattern"]
    )
  },
  {
    name: "write_file",
    description: "Crea o reemplaza un archivo con el contenido dado. Crea las carpetas que falten.",
    parameters: schema({ path: str("Archivo, relativo al workspace o absoluto."), content: str("Contenido completo del archivo.") }, [
      "path",
      "content"
    ])
  },
  {
    name: "edit_file",
    description: "Reemplaza un fragmento exacto de un archivo. old_string tiene que aparecer exactamente una vez; inclu\xED contexto suficiente.",
    parameters: schema(
      {
        path: str("Archivo, relativo al workspace o absoluto."),
        old_string: str("Texto exacto a reemplazar."),
        new_string: str("Texto nuevo.")
      },
      ["path", "old_string", "new_string"]
    )
  },
  {
    name: "run_command",
    description: "Ejecuta un comando de shell (/bin/sh -c) y devuelve stdout, stderr y el c\xF3digo de salida. Timeout de 120 s, sin entrada interactiva.",
    parameters: schema(
      { command: str("Comando a ejecutar."), cwd: str("Carpeta donde ejecutarlo. Default: el workspace.") },
      ["command"]
    )
  }
];
function isToolName(name) {
  return TOOL_NAMES.includes(name);
}
function expandHome(p) {
  if (p === "~") return homedir2();
  if (p.startsWith("~/")) return join(homedir2(), p.slice(2));
  return p;
}
function resolvePath(ws, p) {
  const target = expandHome(p.trim() || ".");
  if (isAbsolute(target)) return resolve(target);
  return resolve(expandHome(ws), target);
}
function isInside(ws, abs) {
  const base = resolve(expandHome(ws));
  return abs === base || abs.startsWith(base.endsWith(sep) ? base : base + sep);
}
function argString(args, key) {
  const v = args[key];
  return typeof v === "string" ? v : void 0;
}
function targetPath(name, args) {
  if (name === "run_command") return argString(args, "cwd") ?? ".";
  return argString(args, "path") ?? ".";
}
function needsPermission(name, args, settings, remembered) {
  if (READ_TOOLS.has(name) && isInside(settings.workspace, resolvePath(settings.workspace, targetPath(name, args)))) return false;
  if (settings.autoApprove) return false;
  return !remembered?.has(name);
}
async function realOrNearest(p) {
  let current = p;
  for (; ; ) {
    try {
      return await realpath(current);
    } catch {
      const parent = dirname(current);
      if (parent === current) return p;
      current = parent;
    }
  }
}
async function escapesWorkspace(ws, p) {
  const base = await realOrNearest(resolve(expandHome(ws)));
  const target = await realOrNearest(resolvePath(ws, p));
  return !isInside(base, target);
}
function displayPath(ws, p) {
  const abs = resolvePath(ws, p);
  if (!isInside(ws, abs)) return abs;
  return relative(resolve(expandHome(ws)), abs) || ".";
}
function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
function clip(text, max) {
  return text.length > max ? `${text.slice(0, max - 1)}\u2026` : text;
}
function summarize(name, args, ws) {
  const path = displayPath(ws, targetPath(name, args));
  switch (name) {
    case "list_dir":
      return `listar ${path}`;
    case "read_file":
      return `leer ${path}`;
    case "search":
      return `buscar "${clip(argString(args, "pattern") ?? "", 80)}" en ${path}`;
    case "write_file":
      return `escribir ${path} (${formatBytes(Buffer.byteLength(argString(args, "content") ?? ""))})`;
    case "edit_file":
      return `editar ${path}`;
    case "run_command": {
      const cmd = clip(argString(args, "command") ?? "", 200);
      return args.cwd !== void 0 ? `${cmd}  (en ${path})` : cmd;
    }
  }
}
function truncate(text, max) {
  if (text.length <= max) return text;
  return `${text.slice(0, max)}
[salida truncada: se muestran ${max} de ${text.length} caracteres]`;
}
var ToolError = class extends Error {
};
function requireString(args, key) {
  const v = args[key];
  if (typeof v !== "string") throw new ToolError(`Falta el par\xE1metro "${key}" (string).`);
  return v;
}
function optInt(args, key) {
  const v = args[key];
  if (v === void 0 || v === null) return void 0;
  const n = typeof v === "string" ? Number(v) : v;
  if (typeof n !== "number" || !Number.isFinite(n)) throw new ToolError(`"${key}" tiene que ser un n\xFAmero.`);
  return Math.floor(n);
}
function isBinary(buf) {
  return buf.subarray(0, 8192).includes(0);
}
async function listDir(ctx, args) {
  const abs = resolvePath(ctx.workspace, argString(args, "path") ?? ".");
  const entries = await readdir(abs, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const lines = entries.slice(0, LIST_MAX_ENTRIES).map((e) => e.isDirectory() ? `${e.name}/` : e.isSymbolicLink() ? `${e.name}@` : e.name);
  if (lines.length === 0) return `${abs} est\xE1 vac\xEDo.`;
  if (entries.length > LIST_MAX_ENTRIES) lines.push(`[se muestran ${LIST_MAX_ENTRIES} de ${entries.length} entradas]`);
  return lines.join("\n");
}
async function readTextFile(abs) {
  const info = await stat(abs);
  if (!info.isFile()) throw new ToolError(`${abs} no es un archivo.`);
  if (info.size > READ_MAX_FILE) throw new ToolError(`${abs} pesa ${formatBytes(info.size)}: es demasiado grande para leerlo.`);
  const buf = await readFile(abs);
  if (isBinary(buf)) throw new ToolError(`${abs} parece un archivo binario.`);
  return buf.toString("utf8");
}
async function readFileTool(ctx, args) {
  const abs = resolvePath(ctx.workspace, requireString(args, "path"));
  const text = await readTextFile(abs);
  const lines = text.split(/\r?\n/);
  if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
  const start = Math.max(1, optInt(args, "offset") ?? 1);
  const limit = Math.min(READ_MAX_LINES, Math.max(1, optInt(args, "limit") ?? READ_MAX_LINES));
  if (text === "") return "(archivo vac\xEDo)";
  if (start > lines.length) return `El archivo tiene ${lines.length} l\xEDneas; offset ${start} est\xE1 fuera de rango.`;
  const out = [];
  let bytes = 0;
  let line = start;
  for (; line < start + limit && line <= lines.length; line++) {
    const row = `${String(line).padStart(6)}	${lines[line - 1]}`;
    bytes += Buffer.byteLength(row) + 1;
    if (bytes > READ_MAX_BYTES && out.length > 0) break;
    out.push(row);
  }
  if (line <= lines.length) out.push(`[mostrando l\xEDneas ${start}-${line - 1} de ${lines.length}; us\xE1 offset=${line} para seguir]`);
  return out.join("\n");
}
async function searchTool(ctx, args) {
  const pattern = requireString(args, "pattern");
  let re;
  try {
    re = new RegExp(pattern);
  } catch (err) {
    throw new ToolError(`Expresi\xF3n regular inv\xE1lida: ${err.message}`);
  }
  const root = resolvePath(ctx.workspace, argString(args, "path") ?? ".");
  const matches = [];
  let scanned = 0;
  let capped = false;
  const show = (file) => isInside(ctx.workspace, file) ? relative(resolve(expandHome(ctx.workspace)), file) : file;
  const scanFile = async (file) => {
    scanned++;
    const info2 = await stat(file).catch(() => null);
    if (!info2 || !info2.isFile() || info2.size > SEARCH_MAX_FILE) return;
    const buf = await readFile(file).catch(() => null);
    if (!buf || isBinary(buf)) return;
    const lines = buf.toString("utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      if (re.test(lines[i])) {
        matches.push(`${show(file)}:${i + 1}: ${clip(lines[i].trim(), 300)}`);
        if (matches.length >= SEARCH_MAX_MATCHES) return;
      }
    }
  };
  const walk = async (dir) => {
    const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const e of entries) {
      if (matches.length >= SEARCH_MAX_MATCHES) return;
      if (scanned >= SEARCH_MAX_FILES) {
        capped = true;
        return;
      }
      const full = join(dir, e.name);
      if (e.isDirectory()) {
        if (!SEARCH_IGNORE.has(e.name)) await walk(full);
      } else if (e.isFile()) {
        await scanFile(full);
      }
    }
  };
  const info = await stat(root);
  if (info.isDirectory()) await walk(root);
  else await scanFile(root);
  if (matches.length === 0) return capped ? `Sin coincidencias en los primeros ${SEARCH_MAX_FILES} archivos.` : "Sin coincidencias.";
  if (matches.length >= SEARCH_MAX_MATCHES) matches.push(`[se cort\xF3 en ${SEARCH_MAX_MATCHES} coincidencias]`);
  else if (capped) matches.push(`[se revisaron s\xF3lo los primeros ${SEARCH_MAX_FILES} archivos]`);
  return matches.join("\n");
}
async function writeFileTool(ctx, args) {
  const path = requireString(args, "path");
  const content = requireString(args, "content");
  const abs = resolvePath(ctx.workspace, path);
  await mkdir(dirname(abs), { recursive: true });
  await writeFile(abs, content, "utf8");
  return `Escrib\xED ${displayPath(ctx.workspace, path)} (${formatBytes(Buffer.byteLength(content))}).`;
}
async function editFileTool(ctx, args) {
  const path = requireString(args, "path");
  const oldString = requireString(args, "old_string");
  const newString = requireString(args, "new_string");
  if (oldString === "") throw new ToolError("old_string no puede estar vac\xEDo.");
  const abs = resolvePath(ctx.workspace, path);
  const text = await readTextFile(abs);
  const first = text.indexOf(oldString);
  if (first === -1) throw new ToolError(`old_string no aparece en ${displayPath(ctx.workspace, path)}. Le\xE9 el archivo y copi\xE1 el texto exacto.`);
  let count = 0;
  for (let i = first; i !== -1; i = text.indexOf(oldString, i + oldString.length)) count++;
  if (count > 1) {
    throw new ToolError(`old_string aparece ${count} veces en ${displayPath(ctx.workspace, path)}. Agreg\xE1 m\xE1s contexto para que sea \xFAnico.`);
  }
  await writeFile(abs, text.slice(0, first) + newString + text.slice(first + oldString.length), "utf8");
  return `Edit\xE9 ${displayPath(ctx.workspace, path)}.`;
}
function runCommand(ctx, args) {
  const command = requireString(args, "command");
  const cwd = resolvePath(ctx.workspace, argString(args, "cwd") ?? ".");
  const timeoutMs = ctx.commandTimeoutMs ?? COMMAND_TIMEOUT_MS;
  return new Promise((done) => {
    let output = "";
    let total = 0;
    let timedOut = false;
    const child = spawn("/bin/sh", ["-c", command], { cwd, detached: true, stdio: ["ignore", "pipe", "pipe"] });
    const onData = (chunk) => {
      const s = chunk.toString("utf8");
      total += s.length;
      if (output.length < MODEL_OUTPUT_LIMIT) output += s.slice(0, MODEL_OUTPUT_LIMIT - output.length);
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    const timer = setTimeout(() => {
      timedOut = true;
      try {
        process.kill(-child.pid, "SIGKILL");
      } catch {
        child.kill("SIGKILL");
      }
    }, timeoutMs);
    child.on("error", (err) => {
      clearTimeout(timer);
      done({ ok: false, output: `No se pudo ejecutar el comando: ${err.message}` });
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      let text = output.trimEnd() || "(sin salida)";
      if (total > MODEL_OUTPUT_LIMIT) text += `
[salida truncada: se muestran ${MODEL_OUTPUT_LIMIT} de ${total} caracteres]`;
      if (timedOut) {
        done({ ok: false, output: `${text}
[timeout: el comando super\xF3 ${Math.round(timeoutMs / 1e3)} s y se cort\xF3]` });
        return;
      }
      done({ ok: code === 0, output: `${text}
[exit code: ${code ?? signal}]` });
    });
  });
}
async function executeTool(name, args, ctx) {
  try {
    switch (name) {
      case "list_dir":
        return { ok: true, output: await listDir(ctx, args) };
      case "read_file":
        return { ok: true, output: await readFileTool(ctx, args) };
      case "search":
        return { ok: true, output: await searchTool(ctx, args) };
      case "write_file":
        return { ok: true, output: await writeFileTool(ctx, args) };
      case "edit_file":
        return { ok: true, output: await editFileTool(ctx, args) };
      case "run_command":
        return await runCommand(ctx, args);
      default:
        return { ok: false, output: `Herramienta desconocida: ${String(name)}` };
    }
  } catch (err) {
    const e = err;
    if (e.code === "ENOENT") return { ok: false, output: `No existe: ${e.path ?? ""}`.trim() };
    if (e.code === "ENOTDIR") return { ok: false, output: `No es un directorio: ${e.path ?? ""}`.trim() };
    if (e.code === "EISDIR") return { ok: false, output: `Es un directorio: ${e.path ?? ""}`.trim() };
    if (e.code === "EACCES" || e.code === "EPERM") return { ok: false, output: `Sin permiso: ${e.path ?? ""}`.trim() };
    return { ok: false, output: e.message || String(err) };
  }
}
var Permissions = class {
  constructor(timeoutMs = PERMISSION_TIMEOUT_MS) {
    this.timeoutMs = timeoutMs;
  }
  timeoutMs;
  pending = /* @__PURE__ */ new Map();
  remembered = /* @__PURE__ */ new Map();
  rememberedFor(agentId) {
    return this.remembered.get(agentId) ?? /* @__PURE__ */ new Set();
  }
  remember(agentId, name) {
    const set = this.remembered.get(agentId) ?? /* @__PURE__ */ new Set();
    set.add(name);
    this.remembered.set(agentId, set);
  }
  request(callId) {
    return new Promise((ok) => {
      const timer = setTimeout(() => this.resolve(callId, "deny"), this.timeoutMs);
      timer.unref();
      this.pending.set(callId, { done: ok, timer });
    });
  }
  resolve(callId, decision) {
    const entry = this.pending.get(callId);
    if (!entry) return false;
    this.pending.delete(callId);
    clearTimeout(entry.timer);
    entry.done(decision);
    return true;
  }
  isPending(callId) {
    return this.pending.has(callId);
  }
  denyAll() {
    for (const id of [...this.pending.keys()]) this.resolve(id, "deny");
  }
};
function parseToolArgs(raw) {
  if (!raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
async function runToolCall(ctx, call) {
  const callId = randomUUID2();
  const base = { runId: ctx.runId, agentId: ctx.agentId, callId };
  const finish = (result) => {
    ctx.emit({ type: "tool_result", ...base, ok: result.ok, output: truncate(result.output, EVENT_OUTPUT_LIMIT) });
    return { ok: result.ok, output: truncate(result.output, MODEL_OUTPUT_LIMIT) };
  };
  const args = parseToolArgs(call.arguments);
  if (!isToolName(call.name)) {
    return { ok: false, output: `Herramienta desconocida: ${call.name}. Las disponibles son: ${TOOL_NAMES.join(", ")}.` };
  }
  const name = call.name;
  if (!args) {
    ctx.emit({ type: "tool_call", ...base, name, args: {}, summary: `${name} (argumentos inv\xE1lidos)` });
    return finish({ ok: false, output: `Los argumentos de ${name} no son un objeto JSON v\xE1lido: ${clip(call.arguments, 200)}` });
  }
  const summary = summarize(name, args, ctx.settings.workspace);
  ctx.emit({ type: "tool_call", ...base, name, args, summary });
  let ask = needsPermission(name, args, ctx.settings, ctx.permissions.rememberedFor(ctx.agentId));
  if (!ask && READ_TOOLS.has(name) && !ctx.settings.autoApprove && !ctx.permissions.rememberedFor(ctx.agentId).has(name)) {
    ask = await escapesWorkspace(ctx.settings.workspace, targetPath(name, args));
  }
  if (ask) {
    ctx.emit({ type: "permission_request", ...base, name, args, summary });
    const decision = await ctx.permissions.request(callId);
    ctx.emit({ type: "permission_resolved", ...base, decision });
    if (decision === "deny") return finish({ ok: false, output: DENIED_MESSAGE });
    if (decision === "always") ctx.permissions.remember(ctx.agentId, name);
  }
  return finish(await executeTool(name, args, { workspace: ctx.settings.workspace, commandTimeoutMs: ctx.commandTimeoutMs }));
}

// server/orchestrator.ts
var MAX_ASSIGNMENTS = 4;
var MAX_TOOL_ITERATIONS = 25;
function normalize(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
function findLead(agents) {
  return agents.find((a) => a.lead) ?? agents[0];
}
function extractJsonObject(raw) {
  for (let start = raw.indexOf("{"); start !== -1; start = raw.indexOf("{", start + 1)) {
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = start; i < raw.length; i++) {
      const ch = raw[i];
      if (inString) {
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') inString = true;
      else if (ch === "{") depth++;
      else if (ch === "}" && --depth === 0) {
        try {
          return JSON.parse(raw.slice(start, i + 1));
        } catch {
          break;
        }
      }
    }
  }
  return void 0;
}
function parseRouting(raw, agents) {
  const parsed = extractJsonObject(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const obj = parsed;
  if (obj.assignments !== void 0 && !Array.isArray(obj.assignments)) return null;
  if (obj.assignments === void 0 && typeof obj.note !== "string") return null;
  const leadId = findLead(agents)?.id;
  const assignments = [];
  for (const item of obj.assignments ?? []) {
    if (!item || typeof item !== "object") continue;
    const entry = item;
    const ref = typeof entry.agent === "string" ? entry.agent : typeof entry.agentId === "string" ? entry.agentId : "";
    const key = normalize(ref.trim());
    if (!key) continue;
    const agent = agents.find((a) => a.id === ref.trim()) ?? agents.find((a) => normalize(a.name) === key);
    if (!agent || agent.id === leadId || assignments.some((a) => a.agentId === agent.id)) continue;
    const task = typeof entry.task === "string" ? entry.task.trim() : "";
    if (!task) continue;
    assignments.push({ agentId: agent.id, task });
    if (assignments.length === MAX_ASSIGNMENTS) break;
  }
  return { note: typeof obj.note === "string" ? obj.note.trim() : "", assignments };
}
var DEMO_KEYWORDS = [
  { text: /\btest|bug|\bqa\b|prueba|segurid/, role: /\bqa\b|test/ },
  { text: /\bpost|linkedin|\bcopy\b|contenido|tweet/, role: /contenido|copy|post/ },
  { text: /\bapi|base de datos|server|servidor|backend|endpoint/, role: /backend/ },
  { text: /\bui\b|pantalla|\bcss\b|frontend|interfaz|boton/, role: /frontend|\bui\b/ },
  { text: /investig|busca|compar|research/, role: /research|investig/ }
];
function demoRoute(text, agents) {
  const lead = findLead(agents);
  const others = agents.filter((a) => a.id !== lead?.id);
  const t = normalize(text);
  const picked = [];
  const add = (agent) => {
    if (agent && !picked.includes(agent) && picked.length < MAX_ASSIGNMENTS) picked.push(agent);
  };
  for (const agent of others) {
    if (new RegExp(`\\b${normalize(agent.name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(t)) add(agent);
  }
  for (const kw of DEMO_KEYWORDS) {
    if (kw.text.test(t)) add(others.find((a) => kw.role.test(normalize(`${a.role} ${a.name}`))));
  }
  if (picked.length === 0) return null;
  const names = picked.map((a) => a.name);
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
  return {
    note: `Esto lo ${picked.length === 1 ? "agarra" : "agarran"} ${list}.`,
    assignments: picked.map((a) => ({ agentId: a.id, task: `Encargate de la parte de ${a.role}: ${text}` }))
  };
}
function agentSystem(agent) {
  return `${agent.prompt}

Tu nombre es ${agent.name} y tu rol en la oficina es: ${agent.role}.`;
}
function toolsSystem(agent, settings) {
  return `${agentSystem(agent)}

Ten\xE9s acceso a la computadora del usuario mediante herramientas: listar carpetas, leer y buscar en archivos, escribir y editar archivos, y ejecutar comandos de shell.
La carpeta de trabajo (workspace) es: ${settings.workspace}
Las rutas relativas se resuelven desde ah\xED.
- Antes de modificar algo, mir\xE1 primero: list\xE1, le\xE9 o busc\xE1 para entender qu\xE9 hay.
- Cont\xE1 brevemente qu\xE9 vas a hacer y qu\xE9 hiciste.
- No hagas acciones destructivas (borrar, sobrescribir trabajo ajeno, comandos irreversibles) salvo que el usuario lo pida expl\xEDcitamente.
- Escribir, editar, ejecutar comandos o leer fuera del workspace puede requerir que el usuario lo apruebe; si lo deniega, no insistas y segu\xED con lo que puedas.`;
}
function usesTools(agent, provider) {
  return agent.tools === true && provider.kind !== "demo";
}
function routingSystem(lead, agents) {
  const roster = agents.filter((a) => a.id !== lead.id).map((a) => `- id: ${a.id} | nombre: ${a.name} | rol: ${a.role}${a.tools ? " | puede usar la PC (archivos y comandos)" : ""}`).join("\n");
  return `${agentSystem(lead)}

Sos quien reparte el trabajo. Tu equipo:
${roster || "(no hay nadie m\xE1s en la oficina)"}

Decid\xED a qui\xE9n le toca el pedido del usuario. Respond\xE9 SOLO con un objeto JSON, sin texto alrededor, con esta forma:
{"note":"frase corta para el usuario","assignments":[{"agent":"<id>","task":"instrucci\xF3n concreta para esa persona"}]}
Us\xE1 como m\xE1ximo ${MAX_ASSIGNMENTS} asignaciones. Si pod\xE9s responder vos solo o es charla, devolv\xE9 "assignments": [].
Si el pedido requiere mirar, crear o cambiar archivos, o correr algo en la computadora del usuario, asignalo SOLO a alguien que "puede usar la PC". Si nadie puede, decilo en la nota y no lo asignes.`;
}
async function collect(agent, office, system, messages) {
  const provider = office.providers.find((p) => p.id === agent.providerId);
  if (!provider) throw new Error(`Provider "${agent.providerId}" no existe`);
  let text = "";
  for await (const chunk of streamChat({ provider, model: agent.model, system, messages })) {
    if (chunk.text) text += chunk.text;
  }
  return text;
}
async function runAgent(ctx, agent, task, message, from) {
  const { office, runId, history, emit } = ctx;
  emit({ type: "agent_start", runId, agentId: agent.id, task, from });
  try {
    const provider = office.providers.find((p) => p.id === agent.providerId);
    if (!provider) throw new Error(`Provider "${agent.providerId}" no existe`);
    const withTools = usesTools(agent, provider);
    const system = withTools ? toolsSystem(agent, ctx.settings) : agentSystem(agent);
    const conv = [...history.get(agent.id), { role: "user", content: message }];
    let text = "";
    let output = 0;
    let sawUsage = false;
    const say = (piece) => {
      text += piece;
      emit({ type: "delta", runId, agentId: agent.id, text: piece });
    };
    for (let step = 1; ; step++) {
      let stepText = "";
      let toolCalls = [];
      const tools = withTools ? TOOL_SPECS : void 0;
      for await (const chunk of streamChat({ provider, model: agent.model, system, messages: conv, tools })) {
        if (chunk.text) {
          if (!stepText && text && !text.endsWith("\n")) say("\n\n");
          stepText += chunk.text;
          say(chunk.text);
        }
        if (chunk.toolCalls) toolCalls = chunk.toolCalls;
        if (chunk.usage) {
          output += chunk.usage.output;
          sawUsage = true;
        }
      }
      if (!withTools || toolCalls.length === 0) break;
      if (step >= MAX_TOOL_ITERATIONS) {
        say(`${text && !text.endsWith("\n") ? "\n\n" : ""}(Me fren\xE9: llegu\xE9 al m\xE1ximo de ${MAX_TOOL_ITERATIONS} pasos con herramientas.)`);
        break;
      }
      conv.push({ role: "assistant", content: stepText, toolCalls });
      for (const call of toolCalls) {
        const result = await runToolCall(
          {
            runId,
            agentId: agent.id,
            settings: ctx.settings,
            permissions: ctx.permissions,
            emit,
            commandTimeoutMs: ctx.commandTimeoutMs
          },
          call
        );
        conv.push({ role: "tool", toolCallId: call.id, name: call.name, content: result.output, isError: !result.ok });
      }
    }
    history.push(agent.id, { role: "user", content: message }, { role: "assistant", content: text });
    emit({ type: "agent_done", runId, agentId: agent.id, text, tokens: sawUsage ? output : Math.ceil(text.length / 4) });
  } catch (err) {
    emit({ type: "agent_error", runId, agentId: agent.id, error: err instanceof Error ? err.message : String(err) });
  }
}
async function runMessage(office, text, target, emit, options = {}) {
  const runId = options.runId ?? randomUUID3();
  const history = options.history ?? new History();
  const ctx = {
    office,
    runId,
    history,
    emit,
    settings: { ...defaultSettings(office.providers), ...office.settings },
    permissions: options.permissions ?? new Permissions(),
    commandTimeoutMs: options.commandTimeoutMs
  };
  emit({ type: "run_start", runId, text, target });
  try {
    const direct = target ? office.agents.find((a) => a.id === target) : void 0;
    if (direct) {
      await runAgent(ctx, direct, text, text, null);
      return runId;
    }
    const lead = findLead(office.agents);
    if (!lead) return runId;
    emit({ type: "routing", runId, leadId: lead.id });
    let routing;
    const provider = office.providers.find((p) => p.id === lead.providerId);
    if (provider?.kind === "demo") {
      routing = demoRoute(text, office.agents);
    } else {
      try {
        const raw = await collect(lead, office, routingSystem(lead, office.agents), [
          ...history.get(lead.id),
          { role: "user", content: text }
        ]);
        routing = parseRouting(raw, office.agents);
      } catch (err) {
        emit({ type: "agent_error", runId, agentId: lead.id, error: err instanceof Error ? err.message : String(err) });
        return runId;
      }
    }
    const assignments = routing?.assignments ?? [];
    emit({ type: "route", runId, leadId: lead.id, note: assignments.length ? routing?.note ?? "" : "", assignments });
    if (assignments.length === 0) {
      await runAgent(ctx, lead, text, text, null);
      return runId;
    }
    await Promise.all(
      assignments.map((a) => {
        const agent = office.agents.find((x) => x.id === a.agentId);
        const others = assignments.filter((o) => o.agentId !== a.agentId).map((o) => `- ${office.agents.find((x) => x.id === o.agentId)?.name}: ${o.task}`).join("\n");
        const brief = [
          `Tu tarea (de ${lead.name}): ${a.task}`,
          others ? `El resto del pedido lo hacen tus compa\xF1eros, no lo hagas vos:
${others}` : "",
          `Pedido original del usuario, s\xF3lo como contexto: ${text}`,
          "Hac\xE9 \xFAnicamente tu parte y entreg\xE1 el resultado directo, sin presentarte."
        ].filter(Boolean).join("\n\n");
        return runAgent(ctx, agent, a.task, brief, lead.id);
      })
    );
    return runId;
  } finally {
    emit({ type: "run_done", runId });
  }
}
export {
  History,
  publicOffice,
  runMessage
};
