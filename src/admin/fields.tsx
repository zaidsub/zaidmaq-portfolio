import { useRef, useState, type ReactNode } from "react";
import { FiChevronDown, FiChevronUp, FiCopy, FiPlus, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import { api } from "./api";

type FieldProps<T> = { label: string; value: T; onChange: (v: T) => void; hint?: string };

export function Text({ label, value, onChange, hint, placeholder, multiline, rows = 4 }: FieldProps<string> & {
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {multiline ? (
        <textarea rows={rows} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type="text" value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

/** A list of strings edited as one item per line. */
export function Lines({ label, value, onChange, hint, rows = 4 }: FieldProps<string[]> & { rows?: number }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <textarea rows={rows} value={(value ?? []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} />
      <span className="field-hint">{hint ?? "One per line."}</span>
    </label>
  );
}

/** A list of strings edited as comma-separated text. */
export function Tags({ label, value, onChange, hint }: FieldProps<string[]>) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input type="text" value={(value ?? []).join(",")} onChange={(e) => onChange(e.target.value.split(","))} />
      <span className="field-hint">{hint ?? "Separate with commas."}</span>
    </label>
  );
}

export function Select({ label, value, onChange, options, hint }: FieldProps<string> & { options: string[] }) {
  const opts = value && !options.includes(value) ? [value, ...options] : options;
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function Color({ label, value, onChange }: FieldProps<string>) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className="color-row">
        <input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#ffffff"} onChange={(e) => onChange(e.target.value)} />
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} />
      </span>
    </label>
  );
}

export function ImageField({ label, value, onChange, notify }: FieldProps<string | undefined> & {
  notify: (msg: string, kind?: "ok" | "error") => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    try {
      const { url } = await api.upload(file);
      onChange(url);
      notify("Image uploaded. Save to publish it.");
    } catch (e) {
      notify((e as Error).message, "error");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="image-field">
        {value ? <img src={value} alt="" /> : <div className="image-empty">No image. The designed tile is shown.</div>}
        <div className="image-actions">
          <button type="button" className="abtn" disabled={busy} onClick={() => input.current?.click()}>
            <FiUpload /> {busy ? "Uploading…" : value ? "Replace" : "Upload image"}
          </button>
          {value && (
            <button type="button" className="abtn abtn-ghost" onClick={() => onChange(undefined)}>
              <FiX /> Remove
            </button>
          )}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
          hidden
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>
      <span className="field-hint">PNG, JPG, WebP, GIF or AVIF, up to 5 MB. A 16:10 landscape image works best.</span>
    </div>
  );
}

/** Editable list of items with add, remove, reorder and duplicate. */
export function ListEditor<T>({
  items,
  onChange,
  makeNew,
  itemTitle,
  render,
  addLabel = "Add item",
  startOpen = false,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  makeNew: () => T;
  itemTitle: (item: T, index: number) => string;
  render: (item: T, set: (next: T) => void) => ReactNode;
  addLabel?: string;
  startOpen?: boolean;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(startOpen ? items.map((_, i) => i) : []));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    setOpen((prev) => {
      const s = new Set<number>();
      prev.forEach((k) => s.add(k === i ? j : k === j ? i : k));
      return s;
    });
  };

  const remove = (i: number) => {
    if (!window.confirm(`Delete "${itemTitle(items[i], i)}"?`)) return;
    onChange(items.filter((_, k) => k !== i));
    setOpen((prev) => {
      const s = new Set<number>();
      prev.forEach((k) => k !== i && s.add(k > i ? k - 1 : k));
      return s;
    });
  };

  const duplicate = (i: number) => {
    const copy = JSON.parse(JSON.stringify(items[i])) as T;
    const next = [...items];
    next.splice(i + 1, 0, copy);
    onChange(next);
  };

  const add = () => {
    onChange([...items, makeNew()]);
    setOpen((prev) => new Set(prev).add(items.length));
  };

  return (
    <div className="list-editor">
      {items.map((item, i) => (
        <div key={i} className={`list-item ${open.has(i) ? "open" : ""}`}>
          <div className="list-head">
            <button type="button" className="list-title" onClick={() => toggle(i)}>
              <span className="list-index">{String(i + 1).padStart(2, "0")}</span>
              <span>{itemTitle(item, i) || "Untitled"}</span>
              {open.has(i) ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            <div className="list-actions">
              <button type="button" title="Move up" onClick={() => move(i, -1)} disabled={i === 0}><FiChevronUp /></button>
              <button type="button" title="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}><FiChevronDown /></button>
              <button type="button" title="Duplicate" onClick={() => duplicate(i)}><FiCopy /></button>
              <button type="button" title="Delete" className="danger" onClick={() => remove(i)}><FiTrash2 /></button>
            </div>
          </div>
          {open.has(i) && (
            <div className="list-body">
              {render(item, (next) => onChange(items.map((it, k) => (k === i ? next : it))))}
            </div>
          )}
        </div>
      ))}
      <button type="button" className="abtn abtn-add" onClick={add}><FiPlus /> {addLabel}</button>
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="field-row">{children}</div>;
}
