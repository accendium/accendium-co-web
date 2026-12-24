"use client";

import Intro from "@/components/intro";
import LiquidToyBackground from "@/components/liquid-toy-background";
import ProfileCard from "@/components/profile-card";
import { Button } from "@/components/ui/button";
import { Github, Mail, Menu, Moon, Sun, Twitter, Youtube, Cloud, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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

export default function PersonalLinkPage() {
  const audio = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(35);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [revealing, setRevealing] = useState(true);

  function playMusic() {
    const track = audio.current;
    if (!track) return;
    track.volume = volume / 100;
    void track.play().catch(() => setPlaying(false));
  }

  function enter() {
    // Keep play() in the user gesture, before the fade to black.
    playMusic();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => setStarted(true), reduced ? 0 : 600);
  }

  return (
    <>
      <audio
        ref={audio}
        src="/sounds/audio-00wind.mp3"
        preload="auto"
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {started ? (
        <>
          <Home
            playing={playing}
            volume={volume}
            onVolumeChange={(value) => {
              setVolume(value);
              if (audio.current) audio.current.volume = value / 100;
            }}
            toggleMusic={() => audio.current?.paused ? playMusic() : audio.current?.pause()}
          />
          {revealing && (
            <div
              aria-hidden="true"
              data-foreground-component
              className="site-curtain fixed inset-0 z-50 bg-black"
              onAnimationEnd={() => setRevealing(false)}
            />
          )}
        </>
      ) : (
        <Intro onEnter={enter} />
      )}
    </>
  );
}

type MusicControls = {
  playing: boolean;
  toggleMusic: () => void;
  volume: number;
  onVolumeChange: (value: number) => void;
};

function Home({ playing, toggleMusic, volume, onVolumeChange }: MusicControls) {
  const glassRef = useRef<HTMLCanvasElement>(null);
  // Firefox can report backdrop-filter support and still paint a sharp WebGL layer.
  const useCanvasBlur = CSS.supports("-moz-appearance", "none") || !CSS.supports("backdrop-filter", "blur(1px)");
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
      <LiquidToyBackground dark={dark} glassRef={useCanvasBlur ? glassRef : undefined} />
      <div
        data-foreground-component
        className={`absolute right-3 top-2 z-20 flex items-center ${dark ? "text-white" : "text-black"}`}
      >
        <div className="music-control flex flex-row-reverse items-center">
          <button
            type="button"
            aria-label={playing ? "Pause music" : "Play music"}
            onClick={toggleMusic}
            className="grid size-11 cursor-pointer place-items-center rounded-full opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100"
          >
            {playing && volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <div className="music-slider">
            <input
              type="range"
              aria-label="Music volume"
              aria-valuetext={`${volume}%`}
              min={0}
              max={100}
              value={volume}
              onChange={(event) => onVolumeChange(event.currentTarget.valueAsNumber)}
              className="h-11 w-28 shrink-0 cursor-pointer accent-current focus-visible:-outline-offset-4"
            />
          </div>
        </div>
        <button
          type="button"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggleTheme}
          className="grid size-11 place-items-center cursor-pointer rounded-full opacity-65 transition-opacity hover:opacity-100 focus-visible:opacity-100"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
      <div
        data-foreground-component
        className={`absolute bottom-2 right-4 z-20 ${dark ? "text-white" : "text-black"}`}
      >
        <div className="flex flex-col items-end text-[11px] leading-5 tracking-wide">
          <a
            href="https://open.spotify.com/track/5IZ2nqUxdweIACqP6peAlP?si=21e0ddc8da8349c9"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-75 hover:opacity-100 hover:underline"
          >
            Audio 00wind by Next to Blue
          </a>
          <a
            href="https://www.shadertoy.com/view/fljBWc"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-75 hover:opacity-100 hover:underline"
          >
            &ldquo;Liquid Toy&rdquo; by Leon Denise
          </a>
        </div>
      </div>
      <ProfileCard
        links={LINKS}
        glassRef={useCanvasBlur ? glassRef : undefined}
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
          className={`fixed bottom-16 left-1/2 -translate-x-1/2 z-20 h-10 w-10 border ${controls}`}
        >
          <Menu size={20} />
        </Button>
      )}
    </div>
  );
}
