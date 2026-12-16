import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, CloudRain, Moon, Music2, Trees } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AmbientSoundEngine,
  SOUNDSCAPE_PRESETS,
  DEFAULT_AUDIO_VOLUME,
} from "../../utils/AmbientSoundscapes";
import { cn } from "../../utils/cn";

const PRESET_STORAGE_KEY = "ritweek_audio_preset";
const VOLUME_STORAGE_KEY = "ritweek_audio_volume";

const PRESET_ICONS = {
  calm: Music2,
  rain: CloudRain,
  night: Moon,
  forest: Trees,
};

function getSavedPreset() {
  if (typeof window === "undefined") return "calm";
  try {
    const saved = window.localStorage.getItem(PRESET_STORAGE_KEY);
    if (SOUNDSCAPE_PRESETS.some((p) => p.id === saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return "calm";
}

function getSavedVolume() {
  if (typeof window === "undefined") return DEFAULT_AUDIO_VOLUME;
  try {
    const raw = window.localStorage.getItem(VOLUME_STORAGE_KEY);
    const parsed = raw !== null ? Number(raw) : NaN;
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_AUDIO_VOLUME;
}

/**
 * Single Sound Icon in Navbar with Hover/Focus Popover & Click-to-Mute/Unmute
 *
 * - Default navbar view: only one compact sound icon button (no extra settings icon).
 * - Desktop hover / keyboard focus: opens floating preset & volume panel;
 *   180ms close delay prevents flicker when moving pointer into the panel.
 * - Click on desktop: toggles mute/unmute directly without forcing panel toggle.
 * - Touch / mobile: tapping the icon opens the panel cleanly with an explicit mute control inside.
 */
function AmbientAudioController() {
  const engineRef = useRef(null);
  const containerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [preset, setPreset] = useState(getSavedPreset);
  const [volume, setVolume] = useState(getSavedVolume);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const engine = new AmbientSoundEngine();
    engineRef.current = engine;
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const handleMouseEnter = () => {
    clearCloseTimer();
    setMenuOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
    }, 180);
  };

  const handleBlur = (event) => {
    if (containerRef.current && !containerRef.current.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  };

  const toggleMutePlayback = () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      engine.stop();
      setIsPlaying(false);
    } else {
      const started = engine.start(preset, volume);
      if (started) setIsPlaying(true);
    }
  };

  const handlePrimaryIconClick = () => {
    // On coarse-pointer / mobile screens without hover, tap opens the popover cleanly
    const isTouchViewport =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);

    if (isTouchViewport && !menuOpen) {
      setMenuOpen(true);
      return;
    }

    // Desktop: primary sound icon is a clean click-to-mute / click-to-unmute toggle
    toggleMutePlayback();
  };

  const handleSelectPreset = (nextPreset) => {
    setPreset(nextPreset);
    try {
      window.localStorage.setItem(PRESET_STORAGE_KEY, nextPreset);
    } catch {
      // Ignore storage errors
    }

    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      engine.switchPreset(nextPreset);
    } else {
      const started = engine.start(nextPreset, volume);
      if (started) setIsPlaying(true);
    }
  };

  const handleVolumeChange = (event) => {
    const next = Number(event.target.value);
    setVolume(next);
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    engineRef.current?.setVolume(next);
  };

  const activePresetObj =
    SOUNDSCAPE_PRESETS.find((item) => item.id === preset) || SOUNDSCAPE_PRESETS[0];

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleBlur}
      className="relative flex items-center"
    >
      {/* Single Compact Sound Icon in Navbar */}
      <button
        type="button"
        onClick={handlePrimaryIconClick}
        aria-label={
          isPlaying
            ? `Mute ambient soundscape (${activePresetObj.label} playing)`
            : `Enable ambient soundscape (${activePresetObj.label})`
        }
        aria-pressed={isPlaying}
        aria-expanded={menuOpen}
        aria-controls="ambient-audio-popover"
        title={isPlaying ? `Mute (${activePresetObj.label})` : `Unmute (${activePresetObj.label})`}
        className={cn(
          "relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors cursor-pointer md:h-9 md:w-9",
          isPlaying
            ? "border-accent bg-accent/15 text-accent"
            : "border-hairline bg-elevated/70 text-ink hover:border-hairline-strong hover:text-accent"
        )}
      >
        {isPlaying ? (
          <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span className="audio-eq-bar-1 h-2 w-[2px] origin-bottom rounded-full bg-current" />
            <span className="audio-eq-bar-2 h-3 w-[2px] origin-bottom rounded-full bg-current" />
            <span className="audio-eq-bar-3 h-1.5 w-[2px] origin-bottom rounded-full bg-current" />
          </span>
        ) : (
          <VolumeX size={15} />
        )}
        {isPlaying && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent"
          />
        )}
      </button>

      {/* Hover / Focus / Tap Floating Audio Panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="ambient-audio-popover"
            role="dialog"
            aria-label="Ambient soundtrack selector"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="theme-surface-transition fixed left-1/2 top-16 z-50 w-[min(17.5rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-hairline p-4 shadow-2xl backdrop-blur-xl sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2.5 sm:translate-x-0"
            style={{ backgroundColor: "var(--surface-panel)" }}
          >
            {/* Header & Current State */}
            <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Ambient Sound
                </p>
                <p className="text-xs font-semibold text-ink">
                  {isPlaying ? `Playing · ${activePresetObj.label}` : `Muted · ${activePresetObj.label}`}
                </p>
              </div>

              <button
                type="button"
                onClick={toggleMutePlayback}
                aria-label={isPlaying ? "Mute audio" : "Unmute and play audio"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                  isPlaying
                    ? "border-accent bg-accent/15 text-ink"
                    : "border-hairline bg-elevated text-ink hover:border-accent"
                )}
              >
                {isPlaying ? <Volume2 size={12} /> : <VolumeX size={12} />}
                <span>{isPlaying ? "Mute" : "Play"}</span>
              </button>
            </div>

            {/* 4 Soundscape Presets */}
            <div className="mt-3 grid grid-cols-2 gap-1.5" role="group" aria-label="Soundscape presets">
              {SOUNDSCAPE_PRESETS.map((item) => {
                const Icon = PRESET_ICONS[item.id] || CloudRain;
                const isSelected = item.id === preset;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPreset(item.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition-colors cursor-pointer",
                      isSelected
                        ? "border-accent bg-accent/15 text-ink"
                        : "border-hairline bg-elevated/70 text-ink-muted hover:border-hairline-strong hover:text-ink"
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon size={13} className={isSelected ? "text-accent" : "text-ink-muted"} aria-hidden="true" />
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isPlaying ? "bg-accent" : "bg-ink-muted"
                          )}
                        />
                      )}
                    </div>
                    <span className="mt-1.5 text-xs font-semibold text-ink">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-[11px] leading-snug text-ink-muted">
              {activePresetObj.description}
            </p>

            {/* Volume Slider (Default 25%) */}
            <div className="mt-3 border-t border-hairline pt-2.5">
              <div className="flex items-center justify-between text-[11px] text-ink-muted">
                <label htmlFor="ambient-volume-slider">Volume</label>
                <span className="font-mono text-ink">{Math.round(volume * 100)}%</span>
              </div>
              <input
                id="ambient-volume-slider"
                type="range"
                min="0"
                max="0.75"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="mt-1.5 w-full accent-current text-accent cursor-pointer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AmbientAudioController;
