import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  FiAward, FiBookOpen, FiBriefcase, FiDownload, FiExternalLink, FiGrid, FiImage, FiLogOut,
  FiRotateCcw, FiSave, FiStar, FiUser, FiZap,
} from "react-icons/fi";
import { defaultContent, PROJECT_CATEGORIES, projectImages, TILE_ICONS, type Content, type Project } from "../data";
import { withDefaults } from "../content";
import { ProjectTile } from "../components/ProjectTile";
import { api, ApiError } from "./api";
import { Color, ImagesField, Lines, ListEditor, Row, Select, Tags, Text } from "./fields";
import "./admin.css";

type Status = "checking" | "login" | "setup" | "ready";
type Toast = { msg: string; kind: "ok" | "error" } | null;

const SECTIONS = [
  { id: "profile", label: "Profile & hero", icon: FiUser },
  { id: "about", label: "About", icon: FiStar },
  { id: "skills", label: "Skills & certificates", icon: FiAward },
  { id: "projects", label: "Projects", icon: FiGrid },
  { id: "experience", label: "Experience", icon: FiBriefcase },
  { id: "ventures", label: "Ventures", icon: FiZap },
  { id: "education", label: "Education", icon: FiBookOpen },
  { id: "images", label: "Image library", icon: FiImage },
] as const;
type SectionId = (typeof SECTIONS)[number]["id"];

/** Trim text and drop empty entries from lists before saving. */
function clean(c: Content): Content {
  const list = (a: string[] | undefined) => (a ?? []).map((s) => s.trim()).filter(Boolean);
  return {
    ...c,
    skills: c.skills.map((g) => ({ ...g, items: list(g.items) })),
    experience: c.experience.map((e) => ({ ...e, points: list(e.points) })),
    projects: c.projects.map((p) => ({ ...p, tags: list(p.tags), role: list(p.role), images: projectImages(p), image: undefined })),
    certifications: list(c.certifications),
  };
}

export default function AdminApp() {
  const [status, setStatus] = useState<Status>("checking");
  const [content, setContent] = useState<Content>(defaultContent);
  const [savedJson, setSavedJson] = useState("");
  const [section, setSection] = useState<SectionId>("profile");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [setupMsg, setSetupMsg] = useState("");

  const notify = useCallback((msg: string, kind: "ok" | "error" = "ok") => {
    setToast({ msg, kind });
    window.setTimeout(() => setToast((t) => (t?.msg === msg ? null : t)), 3500);
  }, []);

  const load = useCallback(async () => {
    const { content: saved } = await api.getContent();
    const c = withDefaults(saved);
    setContent(c);
    setSavedJson(JSON.stringify(c));
    setStatus("ready");
  }, []);

  useEffect(() => {
    document.title = "Admin · zaidmaq.com";
    api.session()
      .then(load)
      .catch((e: ApiError) => {
        if (e.status === 503) {
          setSetupMsg(e.message);
          setStatus("setup");
        } else setStatus("login");
      });
  }, [load]);

  const dirty = status === "ready" && JSON.stringify(content) !== savedJson;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = <K extends keyof Content>(key: K, value: Content[K]) => setContent((c) => ({ ...c, [key]: value }));

  const save = async () => {
    setSaving(true);
    try {
      const cleaned = clean(content);
      await api.saveContent(cleaned);
      setContent(cleaned);
      setSavedJson(JSON.stringify(cleaned));
      notify("Saved. Your changes are live.");
    } catch (e) {
      if ((e as ApiError).status === 401) setStatus("login");
      notify((e as Error).message, "error");
    } finally {
      setSaving(false);
    }
  };

  const undo = async () => {
    if (!window.confirm("Restore the version from before your last save? This goes live immediately.")) return;
    try {
      const { content: prev } = await api.undo();
      const c = withDefaults(prev);
      setContent(c);
      setSavedJson(JSON.stringify(c));
      notify("Restored the previous version.");
    } catch (e) {
      notify((e as Error).message, "error");
    }
  };

  const discard = () => {
    if (window.confirm("Discard your unsaved changes?")) setContent(JSON.parse(savedJson));
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `zaidmaq-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const logout = async () => {
    if (dirty && !window.confirm("You have unsaved changes. Log out anyway?")) return;
    await api.logout().catch(() => undefined);
    setStatus("login");
  };

  if (status === "checking") return <div className="admin-center"><div className="spinner" /></div>;
  if (status === "setup") return <SetupNeeded message={setupMsg} />;
  if (status === "login") return <Login onDone={() => load().catch(() => notify("Could not load content", "error"))} />;

  return (
    <div className="admin">
      <header className="admin-top">
        <div className="admin-brand">
          <span className="logo-mark" /> zaid<span className="logo-dot">.</span> <span className="admin-badge">admin</span>
        </div>
        <div className="admin-top-actions">
          <span className={`save-state ${dirty ? "dirty" : ""}`}>{dirty ? "Unsaved changes" : "All changes saved"}</span>
          {dirty && <button className="abtn abtn-ghost" onClick={discard}>Discard</button>}
          <button className="abtn abtn-primary" onClick={save} disabled={!dirty || saving}>
            <FiSave /> {saving ? "Saving…" : "Save & publish"}
          </button>
        </div>
      </header>

      <aside className="admin-side">
        <nav>
          {SECTIONS.map((s) => (
            <button key={s.id} className={section === s.id ? "active" : ""} onClick={() => setSection(s.id)}>
              <s.icon /> {s.label}
            </button>
          ))}
        </nav>
        <div className="admin-side-bottom">
          <a href="/" target="_blank" rel="noreferrer"><FiExternalLink /> View live site</a>
          <button onClick={undo}><FiRotateCcw /> Undo last save</button>
          <button onClick={exportJson}><FiDownload /> Download backup</button>
          <button onClick={logout}><FiLogOut /> Log out</button>
        </div>
      </aside>

      <main className="admin-main">
        {section === "profile" && (
          <Panel title="Profile & hero" desc="Your name, links and the big headline at the top of the page.">
            <h3 className="panel-sub">Profile</h3>
            <Row>
              <Text label="Full name" value={content.profile.name} onChange={(v) => set("profile", { ...content.profile, name: v })} />
              <Text label="Short name" value={content.profile.shortName} onChange={(v) => set("profile", { ...content.profile, shortName: v })} hint="Used for the logo." />
            </Row>
            <Text label="Location" value={content.profile.location} onChange={(v) => set("profile", { ...content.profile, location: v })} />
            <Text label="Intro under the headline" multiline rows={3} value={content.profile.intro} onChange={(v) => set("profile", { ...content.profile, intro: v })} />
            <Row>
              <Text label="Email" value={content.profile.email} onChange={(v) => set("profile", { ...content.profile, email: v })} />
              <Text label="GitHub URL" value={content.profile.github} onChange={(v) => set("profile", { ...content.profile, github: v })} />
            </Row>
            <Text label="LinkedIn URL" value={content.profile.linkedin} onChange={(v) => set("profile", { ...content.profile, linkedin: v })} />

            <h3 className="panel-sub">Headline</h3>
            <Text label="First line" value={content.hero.line1} onChange={(v) => set("hero", { ...content.hero, line1: v })} />
            <Text label="Second line" value={content.hero.line2} onChange={(v) => set("hero", { ...content.hero, line2: v })} />
            <Text
              label="Highlighted word"
              value={content.hero.emphasis}
              onChange={(v) => set("hero", { ...content.hero, emphasis: v })}
              hint="Must appear in the second line. It's shown in blue italics."
            />
          </Panel>
        )}

        {section === "about" && (
          <Panel title="About" desc="The about paragraph, the 'at a glance' box and the four focus cards.">
            <Text label="About paragraph" multiline rows={7} value={content.about.text} onChange={(v) => set("about", { ...content.about, text: v })} />
            <h3 className="panel-sub">At a glance</h3>
            <ListEditor
              items={content.glance}
              onChange={(v) => set("glance", v)}
              makeNew={() => ({ label: "Label", value: "" })}
              itemTitle={(g) => `${g.label}: ${g.value}`}
              addLabel="Add row"
              render={(g, upd) => (
                <Row>
                  <Text label="Label" value={g.label} onChange={(v) => upd({ ...g, label: v })} />
                  <Text label="Value" value={g.value} onChange={(v) => upd({ ...g, value: v })} />
                </Row>
              )}
            />
            <h3 className="panel-sub">Focus cards</h3>
            <ListEditor
              items={content.about.focus}
              onChange={(v) => set("about", { ...content.about, focus: v })}
              makeNew={() => ({ title: "New focus", desc: "" })}
              itemTitle={(f) => f.title}
              addLabel="Add card"
              render={(f, upd) => (
                <>
                  <Text label="Title" value={f.title} onChange={(v) => upd({ ...f, title: v })} />
                  <Text label="Description" multiline rows={2} value={f.desc} onChange={(v) => upd({ ...f, desc: v })} />
                </>
              )}
            />
          </Panel>
        )}

        {section === "skills" && (
          <Panel title="Skills & certificates" desc="Skill rows in the About section, and the certificate badges under Education.">
            <ListEditor
              items={content.skills}
              onChange={(v) => set("skills", v)}
              makeNew={() => ({ group: "New group", items: [] })}
              itemTitle={(g) => `${g.group} (${g.items.filter((s) => s.trim()).length})`}
              addLabel="Add skill group"
              render={(g, upd) => (
                <>
                  <Text label="Group name" value={g.group} onChange={(v) => upd({ ...g, group: v })} />
                  <Tags label="Skills" value={g.items} onChange={(v) => upd({ ...g, items: v })} />
                </>
              )}
            />
            <h3 className="panel-sub">Certificates</h3>
            <Lines label="Certificates" value={content.certifications} onChange={(v) => set("certifications", v)} rows={3} />
          </Panel>
        )}

        {section === "projects" && (
          <Panel title="Projects" desc="Order here is the order on the site and in the rotating ring. Click a project to edit it.">
            <ListEditor
              items={content.projects}
              onChange={(v) => set("projects", v)}
              makeNew={newProject}
              itemTitle={(p) => p.title}
              addLabel="Add project"
              render={(p, upd) => <ProjectForm project={p} onChange={upd} notify={notify} />}
            />
          </Panel>
        )}

        {section === "experience" && (
          <Panel title="Experience" desc="Your jobs, newest first.">
            <ListEditor
              items={content.experience}
              onChange={(v) => set("experience", v)}
              makeNew={() => ({ company: "Company", role: "Role", period: "", points: [] })}
              itemTitle={(e) => `${e.role} · ${e.company}`}
              addLabel="Add job"
              render={(e, upd) => (
                <>
                  <Row>
                    <Text label="Role" value={e.role} onChange={(v) => upd({ ...e, role: v })} />
                    <Text label="Company" value={e.company} onChange={(v) => upd({ ...e, company: v })} />
                  </Row>
                  <Text label="Dates" value={e.period ?? ""} onChange={(v) => upd({ ...e, period: v })} placeholder="e.g. Jun 2024 – Apr 2025" />
                  <Lines label="What you did" value={e.points} onChange={(v) => upd({ ...e, points: v })} hint="One bullet per line." />
                </>
              )}
            />
          </Panel>
        )}

        {section === "ventures" && (
          <Panel title="Ventures" desc="Side work and startup ideas.">
            <ListEditor
              items={content.ventures}
              onChange={(v) => set("ventures", v)}
              makeNew={() => ({ title: "New venture", tag: "Concept", desc: "" })}
              itemTitle={(v) => v.title}
              addLabel="Add venture"
              render={(v, upd) => (
                <>
                  <Row>
                    <Text label="Title" value={v.title} onChange={(x) => upd({ ...v, title: x })} />
                    <Text label="Status label" value={v.tag} onChange={(x) => upd({ ...v, tag: x })} placeholder="Active, Concept…" />
                  </Row>
                  <Text label="Description" multiline rows={3} value={v.desc} onChange={(x) => upd({ ...v, desc: x })} />
                </>
              )}
            />
          </Panel>
        )}

        {section === "education" && (
          <Panel title="Education" desc="Degrees and schools.">
            <ListEditor
              items={content.education}
              onChange={(v) => set("education", v)}
              makeNew={() => ({ degree: "Degree", school: "School", period: "" })}
              itemTitle={(e) => e.degree}
              addLabel="Add education"
              render={(e, upd) => (
                <>
                  <Text label="Degree" value={e.degree} onChange={(v) => upd({ ...e, degree: v })} />
                  <Row>
                    <Text label="School" value={e.school} onChange={(v) => upd({ ...e, school: v })} />
                    <Text label="Dates or place" value={e.period} onChange={(v) => upd({ ...e, period: v })} />
                  </Row>
                </>
              )}
            />
          </Panel>
        )}

        {section === "images" && <ImageLibrary content={content} notify={notify} />}
      </main>

      {toast && <div className={`toast ${toast.kind}`}>{toast.msg}</div>}
    </div>
  );
}

function newProject(): Project {
  return {
    title: "New project",
    short: "New project",
    category: PROJECT_CATEGORIES[0],
    context: "",
    desc: "",
    role: [],
    tags: [],
    tile: { bg: "#ffffff", fg: "#141414", icon: "cpu" },
  };
}

function ProjectForm({ project: p, onChange: upd, notify }: {
  project: Project;
  onChange: (p: Project) => void;
  notify: (msg: string, kind?: "ok" | "error") => void;
}) {
  const tile = p.tile ?? { bg: "#ffffff", fg: "#141414", icon: "cpu" };
  const images = projectImages(p);
  return (
    <div className="project-form">
      <div className="project-form-fields">
        <Row>
          <Text label="Title" value={p.title} onChange={(v) => upd({ ...p, title: v })} />
          <Text label="Short name" value={p.short} onChange={(v) => upd({ ...p, short: v })} hint="Shown on the cards." />
        </Row>
        <Row>
          <Select label="Category" value={p.category} options={PROJECT_CATEGORIES} onChange={(v) => upd({ ...p, category: v })} />
          <Text label="Status badge" value={p.status ?? ""} onChange={(v) => upd({ ...p, status: v || undefined })} placeholder="e.g. In progress" />
        </Row>
        <Text label="Context line" value={p.context ?? ""} onChange={(v) => upd({ ...p, context: v })} placeholder="Course · Team of 3 · Nov 2026" />
        <Text label="Description" multiline rows={3} value={p.desc} onChange={(v) => upd({ ...p, desc: v })} />
        <Lines label="What I did" value={p.role ?? []} onChange={(v) => upd({ ...p, role: v })} hint="Bullets in the project popup, one per line." />
        <Tags label="Tags" value={p.tags} onChange={(v) => upd({ ...p, tags: v })} />
        <Row>
          <Text label="Highlight" value={p.highlight ?? ""} onChange={(v) => upd({ ...p, highlight: v || undefined })} placeholder="A key number or result" />
          <Text label="Link" value={p.link ?? ""} onChange={(v) => upd({ ...p, link: v || undefined })} placeholder="https://github.com/…" />
        </Row>
        <ImagesField label="Images" value={images} onChange={(v) => upd({ ...p, images: v, image: undefined })} notify={notify} />
        {images.length === 0 && (
          <Row>
            <Color label="Tile background" value={tile.bg} onChange={(v) => upd({ ...p, tile: { ...tile, bg: v } })} />
            <Color label="Tile text" value={tile.fg} onChange={(v) => upd({ ...p, tile: { ...tile, fg: v } })} />
            <Select label="Tile icon" value={tile.icon} options={TILE_ICONS} onChange={(v) => upd({ ...p, tile: { ...tile, icon: v } })} />
          </Row>
        )}
      </div>
      <div className="project-preview">
        <span className="field-label">Preview</span>
        <div className="project-preview-tile"><ProjectTile project={p} compact /></div>
      </div>
    </div>
  );
}

function ImageLibrary({ content, notify }: { content: Content; notify: (m: string, k?: "ok" | "error") => void }) {
  const [images, setImages] = useState<{ url: string; name?: string; size?: number }[] | null>(null);
  const used = useMemo(() => new Set(content.projects.flatMap((p) => projectImages(p))), [content]);

  const refresh = useCallback(() => {
    api.images().then((r) => setImages(r.images)).catch((e) => notify(e.message, "error"));
  }, [notify]);
  useEffect(refresh, [refresh]);

  const remove = async (url: string) => {
    if (used.has(url)) return notify("This image is used by a project. Remove it there first.", "error");
    if (!window.confirm("Delete this image permanently?")) return;
    try {
      await api.deleteImage(url);
      refresh();
    } catch (e) {
      notify((e as Error).message, "error");
    }
  };

  return (
    <Panel title="Image library" desc="Every image you've uploaded. Add new ones from a project's Images field.">
      {images === null ? (
        <div className="spinner" />
      ) : images.length === 0 ? (
        <p className="muted">No images uploaded yet.</p>
      ) : (
        <div className="image-grid">
          {images.map((img) => (
            <div key={img.url} className="image-card">
              <img src={img.url} alt={img.name ?? ""} loading="lazy" />
              <div className="image-card-meta">
                <span title={img.name}>{img.name || img.url}</span>
                <span className="muted">
                  {img.size ? `${Math.round(img.size / 1024)} KB` : ""}{used.has(img.url) ? " · in use" : ""}
                </span>
              </div>
              <button className="abtn abtn-ghost danger" onClick={() => remove(img.url)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

function Panel({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h1>{title}</h1>
      <p className="panel-desc">{desc}</p>
      {children}
    </section>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.login(password);
      onDone();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-center">
      <form className="login" onSubmit={submit}>
        <div className="admin-brand"><span className="logo-mark" /> zaid<span className="logo-dot">.</span> <span className="admin-badge">admin</span></div>
        <h1>Sign in</h1>
        <p className="muted">Edit the content of zaidmaq.com.</p>
        <label className="field">
          <span className="field-label">Password</span>
          <input type="password" autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="login-error">{error}</p>}
        <button className="abtn abtn-primary" disabled={busy || !password}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

function SetupNeeded({ message }: { message: string }) {
  return (
    <div className="admin-center">
      <div className="login">
        <h1>Admin isn't set up yet</h1>
        <p className="muted">{message}</p>
        <p className="muted">Add the secrets in Cloudflare (Workers &amp; Pages → zaidmaq-portfolio → Settings → Variables and Secrets), then reload this page.</p>
      </div>
    </div>
  );
}
