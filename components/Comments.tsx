"use client";
import Giscus from "@giscus/react";
import { useEffect, useState } from "react";

export function Comments() {
  const [theme, setTheme] = useState<string>();
  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "dark" ? "dark_dimmed" : "light");
    read();
    addEventListener("theme", read);
    return () => removeEventListener("theme", read);
  }, []);
  return theme ? <Giscus repo="Ari1009/yorozuya" repoId="R_kgDOJx2SsA" category="Announcements" categoryId="DIC_kwDOJx2SsM4CXb40" mapping="url" inputPosition="bottom" theme={theme} lang="en" loading="lazy" /> : null;
}
