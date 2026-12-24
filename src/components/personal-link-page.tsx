"use client";

import LiquidToyBackground from "@/components/liquid-toy-background";
import ProfileCard from "@/components/profile-card";
import { Button } from "@/components/ui/button";
import { Github, Mail, Menu, Moon, Sun, Twitter, Youtube, Cloud } from "lucide-react";
import { useEffect, useState } from "react";

const LINKS = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@ccendium",
    icon: Youtube,
  },
  {
    name: "Twitter",
    url: "https://twitter.com/ccendium",
    icon: Twitter,
  },
  {
    name: "GitHub",
    url: "https://github.com/accendium",
    icon: Github,
  },
  {
    name: "Soundcloud",
    url: "https://soundcloud.com/accendium",
    icon: Cloud,
  },
  {
    name: "Email",
    url: "mailto:contact@accendium.co",
    icon: Mail,
  },
];

export default function Component() {
  const [isCardOpen, setIsCardOpen] = useState(true);

  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      setDark(localStorage.getItem("theme") === "dark");
    } catch {
      // Storage can be disabled by the browser.
    }
  }, []);

  function toggleTheme() {
    setDark(!dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // The switch still works for this visit.
    }
  }

  const controls = dark
    ? "border-white/25 bg-neutral-950/80 text-white hover:bg-neutral-800 hover:text-white"
    : "border-black/15 bg-white/80 text-neutral-900 hover:bg-white hover:text-neutral-900";

  return (
    <div
      className={`min-h-dvh relative overflow-hidden select-none ${dark ? "bg-neutral-950" : "bg-neutral-300"}`}
    >
      <LiquidToyBackground dark={dark} />
      <button
        type="button"
        data-foreground-component
        role="switch"
        aria-label="Dark mode"
        aria-checked={dark}
        onClick={toggleTheme}
        className={`absolute left-4 top-3 z-20 flex h-9 w-16 items-center rounded-full border p-1 shadow-sm cursor-pointer focus-visible:outline-offset-2 ${controls}`}
      >
        <span className={`grid size-6 place-items-center rounded-full motion-safe:transition-transform ${dark ? "translate-x-[30px] bg-white text-neutral-950" : "bg-neutral-900 text-white"}`}>
          {dark ? <Moon size={15} /> : <Sun size={15} />}
        </span>
      </button>
      <ProfileCard
        links={LINKS}
        isCardOpen={isCardOpen}
        setIsCardOpen={setIsCardOpen}
        variant={dark ? "dark" : "light"}
      />

      {!isCardOpen && (
        <Button
          data-foreground-component
          onClick={() => setIsCardOpen(true)}
          aria-label="Open profile card"
          variant="outline"
          size="icon"
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-20 h-10 w-10 border ${controls}`}
        >
          <Menu size={20} />
        </Button>
      )}
    </div>
  );
}
