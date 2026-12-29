import { createContext, useContext, type ReactNode } from "react";
import { defaultContent, type Content } from "./data";

declare global {
  interface Window {
    __CONTENT__?: Partial<Content> | null;
  }
}

/** Fill any missing sections with defaults so a partial save never breaks the page. */
export function withDefaults(saved: Partial<Content> | null | undefined): Content {
  if (!saved || typeof saved !== "object") return defaultContent;
  return {
    ...defaultContent,
    ...saved,
    profile: { ...defaultContent.profile, ...(saved.profile ?? {}) },
    hero: { ...defaultContent.hero, ...(saved.hero ?? {}) },
    about: { ...defaultContent.about, ...(saved.about ?? {}) },
  };
}

/** Content the Worker injected into the page, or the defaults. */
export function initialContent(): Content {
  return withDefaults(typeof window !== "undefined" ? window.__CONTENT__ : null);
}

const ContentContext = createContext<Content>(defaultContent);

export function ContentProvider({ value, children }: { value: Content; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
