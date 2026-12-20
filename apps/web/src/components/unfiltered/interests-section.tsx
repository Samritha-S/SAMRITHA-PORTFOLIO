"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import {
  Music,
  Compass,
  Footprints,
  BookOpen,
  Sparkles,
  Heart,
  Volume2,
  VolumeX,
  RotateCw,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
} from "lucide-react";

export function InterestsSection() {
  return (
    <section id="interests" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#E5D9C5]/45 relative border-y border-[var(--border-subtle)]/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-medium">
            The Things That Make Me Me
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
            Interests & Little Obsessions
          </h2>
          <div className="gold-hairline w-24 mx-auto mt-4" />
          <p className="text-sm text-[var(--text-primary)]/85 max-w-xl mx-auto mt-4 leading-relaxed">
            Not certificates, not deadlines — just the passions, curiosities, and quirks
            that breathe life into ordinary days.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {/* 1. Music Soundboard Dock (Sharp / Audio Rack Styling) */}
          <MusicModule />

          {/* 2. Mint Chocolate Chip (Tactile Soft Scoop / HoldButton Feel) */}
          <MintChocChipModule />

          {/* 3. Marvel 3D Flip Card (Interactive Comic Card) */}
          <MarvelCardFlipModule />

          {/* 4. Walking Step Path (Cartographic Route Styling) */}
          <WalkingModule />

          {/* 5. Pet Every Dog I See (Organic Warm Pebble Styling) */}
          <DogPettingModule />

          {/* 6. Poetry Notebook (Deckle Edge / Folded Corner Stationery) */}
          <PoetryModule />

          {/* 7. Travelling Postcards Stack (Overlapping Physical Deck) */}
          <div className="md:col-span-2 lg:col-span-3 mt-4">
            <TravellingCardStackModule />
          </div>
        </div>
      </div>
    </section>
  );
}

interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  previewUrl: string | null;
  artworkUrl?: string | null;
}

// Shuffled fallback list matching /api/music so the card renders immediately.
const DEFAULT_TRACKS: MusicTrack[] = [
  { id: "t1", title: "I Think They Call This Love", artist: "Matthew Ifield", previewUrl: null },
  { id: "t2", title: "Jhol", artist: "Maanu & Annural Khalid", previewUrl: null },
  { id: "t3", title: "For a Reason", artist: "Karan Aujla", previewUrl: null },
  { id: "t4", title: "Until I Found You", artist: "Stephen Sanchez", previewUrl: null },
  { id: "t5", title: "Pal Pal", artist: "AliSoomroMusic", previewUrl: null },
  { id: "t6", title: "Arz Kiya Hai", artist: "Anuv Jain", previewUrl: null },
  { id: "t7", title: "Amsham", artist: "Aksomaniac", previewUrl: null },
  { id: "t8", title: "Boyfriend", artist: "Karan Aujla", previewUrl: null },
  { id: "t9", title: "Udi Udi", artist: "Aneesh", previewUrl: null },
];

/* 1. Music Waveform — Audio Deck Container with 3D Flip */
function MusicModule() {
  const [tracks, setTracks] = useState<MusicTrack[]>(DEFAULT_TRACKS);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [scrubPosition, setScrubPosition] = useState(0);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldAutoPlayRef = useRef(false);
  const fadeFrameRef = useRef<number | null>(null);
  const isTransitionFadeRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (audio: HTMLAudioElement, from: number, to: number, durationMs: number) => {
      cancelFade();
      const clampedFrom = Math.max(0, Math.min(1, from));
      const clampedTo = Math.max(0, Math.min(1, to));
      audio.volume = clampedFrom;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - start) / durationMs));
        audio.volume = Math.max(0, Math.min(1, clampedFrom + (clampedTo - clampedFrom) * progress));
        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(tick);
        } else {
          fadeFrameRef.current = null;
        }
      };
      fadeFrameRef.current = requestAnimationFrame(tick);
    },
    [cancelFade]
  );

  useEffect(() => cancelFade, [cancelFade]);

  const bars = [40, 65, 85, 30, 95, 75, 45, 90, 60, 100, 70, 50, 80, 65, 90, 40, 75, 95, 55, 35];
  const currentTrack = tracks[trackIndex] ?? DEFAULT_TRACKS[0];

  useEffect(() => {
    let active = true;
    fetch("/api/music")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.tracks) || data.tracks.length === 0) return;
        setTracks(data.tracks);
        setTrackIndex((prev) => (prev < data.tracks.length ? prev : 0));
      })
      .catch(() => {
        // Keep metadata fallback list
      });
    return () => {
      active = false;
    };
  }, []);

  const changeTrack = useCallback(
    (delta: number, autoPlay?: boolean, fromTransition = false) => {
      cancelFade();
      const wantPlay = autoPlay ?? isPlaying;
      isTransitionFadeRef.current = fromTransition;
      setTrackIndex((prev) => {
        const step = delta >= 0 ? 1 : -1;
        let next = (prev + delta + tracks.length) % tracks.length;
        if (wantPlay && tracks.some((t) => Boolean(t.previewUrl))) {
          let attempts = 0;
          while (!tracks[next]?.previewUrl && attempts < tracks.length) {
            next = (next + step + tracks.length) % tracks.length;
            attempts += 1;
          }
        }
        return next;
      });
      setScrubPosition(0);
      setStatusNote(null);
      shouldAutoPlayRef.current = wantPlay;
    },
    [tracks, isPlaying, cancelFade]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack?.previewUrl) {
      audio.pause();
      audio.removeAttribute("src");
      if (shouldAutoPlayRef.current) {
        shouldAutoPlayRef.current = false;
        isTransitionFadeRef.current = false;
        setIsPlaying(false);
        setStatusNote("Preview unavailable");
      }
      return;
    }

    if (audio.src !== currentTrack.previewUrl) {
      audio.src = currentTrack.previewUrl;
      audio.load();
    }

    if (shouldAutoPlayRef.current) {
      const useFadeIn = isTransitionFadeRef.current;
      shouldAutoPlayRef.current = false;
      isTransitionFadeRef.current = false;
      if (useFadeIn) {
        audio.volume = 0;
      } else {
        cancelFade();
        audio.volume = 1;
      }
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setStatusNote(null);
          if (useFadeIn) {
            fadeVolume(audio, 0, 1, 1100);
          }
        })
        .catch(() => {
          audio.volume = 1;
          setIsPlaying(false);
          setStatusNote("Tap play to start");
        });
    }
  }, [currentTrack?.previewUrl, trackIndex, cancelFade, fadeVolume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack?.previewUrl) {
      setIsPlaying(false);
      setStatusNote("Preview unavailable");
      return;
    }

    cancelFade();
    if (isPlaying) {
      audio.pause();
      audio.volume = 1;
      setIsPlaying(false);
    } else {
      if (audio.src !== currentTrack.previewUrl) {
        audio.src = currentTrack.previewUrl;
      }
      audio.volume = 0.2;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setStatusNote(null);
          fadeVolume(audio, 0.2, 1, 450);
        })
        .catch(() => {
          audio.volume = 1;
          setIsPlaying(false);
          setStatusNote("Preview blocked");
        });
    }
  };

  const seekBy = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    cancelFade();
    const next = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
    audio.currentTime = next;
    if (audio.duration - next > 1.8) audio.volume = 1;
    setScrubPosition((next / audio.duration) * 100);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    setScrubPosition(percent);
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      cancelFade();
      const next = (percent / 100) * audio.duration;
      audio.currentTime = next;
      if (audio.duration - next > 1.8) audio.volume = 1;
    }
  };

  return (
    <div
      onClick={() => setIsFlipped((f) => !f)}
      className="perspective-1000 h-[310px] select-none group cursor-pointer"
    >
      {/* Persistent audio element outside the 3D faces so flipping never interrupts playback */}
      <audio
        ref={audioRef}
        src={currentTrack?.previewUrl || undefined}
        preload="metadata"
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setScrubPosition((el.currentTime / el.duration) * 100);
            const remaining = el.duration - el.currentTime;
            if (!el.paused && el.duration > 3 && remaining <= 1.8) {
              cancelFade();
              el.volume = Math.max(0, Math.min(1, remaining / 1.8));
            }
          }
        }}
        onEnded={() => changeTrack(1, true, true)}
      />

      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative transform-style-3d rounded-lg"
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 backface-hidden rounded-lg p-6 bg-[var(--bg-base)] border-l-4 border-l-[var(--accent-secondary)] border-y border-r border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[var(--surface-plum)]">
                <Music className="w-5 h-5" />
                <span className="text-xs uppercase tracking-wider font-semibold font-mono">
                  Track Audio Dock
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(true);
                  }}
                  aria-label="Flip card to view song and artist"
                  title="Show song & artist"
                  className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-gold)] hover:scale-105 transition-transform cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label={isPlaying ? "Pause song" : "Play song"}
                  className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-gold)] hover:scale-105 transition-transform cursor-pointer"
                >
                  {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-1.5">
              Songs on Infinite Loop
            </h3>
            <p className="text-xs text-[var(--text-primary)]/75 leading-relaxed mb-4">
              The songs I replay too much until every note, bassline, and subtle whisper feels like a home I know by heart.
            </p>
          </div>

          <div>
            {/* Interactive Waveform Scrub */}
            <div
              className="h-14 flex items-end justify-between gap-1 py-2 cursor-pointer bg-[var(--bg-elevated)]/60 rounded-md px-3 border border-[var(--border-subtle)]"
              onClick={handleScrub}
            >
              {bars.map((height, i) => {
                const barPercent = (i / (bars.length - 1)) * 100;
                const isPassed = barPercent <= scrubPosition;
                return (
                  <motion.div
                    key={i}
                    animate={{
                      height: isPlaying ? [`${height * 0.4}%`, `${height}%`, `${height * 0.6}%`] : `${height}%`,
                    }}
                    transition={{
                      duration: 0.8 + (i % 5) * 0.15,
                      repeat: isPlaying ? Infinity : 0,
                      repeatType: "reverse",
                    }}
                    style={{
                      backgroundColor: isPassed ? "var(--accent-gold)" : "rgba(139, 95, 191, 0.35)",
                    }}
                    className="w-1.5 rounded-sm transition-colors duration-150"
                  />
                );
              })}
            </div>

            {/* Transport Controls */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeTrack(-1, undefined, isPlaying);
                }}
                aria-label="Previous song"
                className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]/80 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  seekBy(-5);
                }}
                aria-label="Rewind 5 seconds"
                className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]/80 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer"
              >
                <Rewind className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={isPlaying ? "Pause song" : "Play song"}
                className="px-3 py-1.5 rounded-md bg-[var(--surface-plum)] text-[var(--text-on-dark)] hover:brightness-110 transition-all cursor-pointer flex items-center gap-1"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  seekBy(5);
                }}
                aria-label="Fast-forward 5 seconds"
                className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]/80 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer"
              >
                <FastForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeTrack(1, undefined, isPlaying);
                }}
                aria-label="Next song"
                className="p-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]/80 hover:text-[var(--accent-gold)] hover:border-[var(--accent-gold)]/50 transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex justify-between items-center text-[10px] text-[var(--text-primary)]/60 mt-2">
              <span>{statusNote ?? "Tap card for track details"}</span>
              <span className="text-[var(--accent-gold)] font-medium">
                {isPlaying ? "● Now Playing" : `${trackIndex + 1}/${tracks.length}`}
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE (180deg flipped): Song Name & Singer */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-lg p-6 bg-[var(--surface-amethyst)] border-2 border-[var(--accent-gold)]/60 flex flex-col justify-between shadow-md">
          <div className="flex justify-between items-center text-[10px] font-mono text-[var(--accent-gold)]">
            <span className="flex items-center gap-1.5 uppercase tracking-wider">
              <Music className="w-3.5 h-3.5" /> Now Spinning
            </span>
            <div className="flex items-center gap-2">
              <span>{trackIndex + 1}/{tracks.length}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                aria-label="Flip back to audio dock"
                title="Back to player"
                className="p-1 rounded-md border border-[var(--accent-gold)]/40 text-[var(--accent-gold)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="text-center my-auto px-2">
            <p className="font-serif text-xl sm:text-2xl text-[var(--text-on-dark)] leading-snug">
              {currentTrack.title}
            </p>
            <p className="text-xs font-mono text-[var(--accent-gold)] mt-2.5 tracking-wide">
              {currentTrack.artist}
            </p>
            {statusNote && (
              <p className="text-[10px] text-[var(--text-on-dark)]/65 mt-2">
                {statusNote}
              </p>
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeTrack(-1, undefined, isPlaying);
                }}
                aria-label="Previous song"
                className="p-1.5 rounded-md border border-[var(--accent-gold)]/40 text-[var(--text-on-dark)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                aria-label={isPlaying ? "Pause song" : "Play song"}
                className="px-3.5 py-1.5 rounded-md bg-[var(--accent-gold)] text-[var(--surface-amethyst)] hover:brightness-105 transition-all cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  changeTrack(1, undefined, isPlaying);
                }}
                aria-label="Next song"
                className="p-1.5 rounded-md border border-[var(--accent-gold)]/40 text-[var(--text-on-dark)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[10px] text-[var(--accent-gold)]/80">
              Tap card to return
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* 2. Mint Chocolate Chip — Tactile Scoop Container */
function MintChocChipModule() {
  const [bites, setBites] = useState(0);

  return (
    <div
      onClick={() => setBites((b) => (b + 1) % 5)}
      className="rounded-[28px] p-6 bg-[var(--surface-forest)] text-[var(--text-on-dark)] border border-[var(--accent-gold)]/30 hover:border-[var(--accent-gold)]/70 transition-all duration-300 relative overflow-hidden cursor-pointer select-none group shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-secondary)]">
          Guilty Pleasure
        </span>
        <span className="text-xs text-[var(--accent-gold)] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-base)]/15">
          Bite {bites}/4
        </span>
      </div>

      <h3 className="font-serif text-xl font-medium text-[var(--text-on-dark)] mb-2">
        Mint Chocolate Chip
      </h3>
      <p className="text-xs text-[var(--text-on-dark)]/80 leading-relaxed mb-4">
        Superior flavor debate settled. Crisp, refreshing cooling mint studded with bittersweet chocolate flakes. Pure joy.
      </p>

      {/* Scoop interactive visual */}
      <div className="h-24 flex items-center justify-center relative my-2">
        <motion.div
          animate={{ rotate: bites * 12, scale: 1 - bites * 0.05 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-[#A8D5BA] to-[#7EA18C] shadow-inner relative flex items-center justify-center border-2 border-[var(--accent-gold)]/50"
        >
          {/* Chocolate chips */}
          <span className="absolute top-4 left-5 w-2 h-2 rounded-sm bg-[#3D2B1F]" />
          <span className="absolute bottom-5 right-5 w-2.5 h-2.5 rounded-sm bg-[#3D2B1F]" />
          <span className="absolute top-8 right-6 w-1.5 h-1.5 rounded-sm bg-[#3D2B1F]" />
          <span className="absolute bottom-6 left-6 w-2 h-2 rounded-sm bg-[#3D2B1F]" />
          <span className="text-2xl select-none">🍦</span>
        </motion.div>
      </div>
      <p className="text-center text-[11px] text-[var(--accent-gold)] font-medium mt-1">
        Tap the scoop to take a taste
      </p>
    </div>
  );
}

/* 3. Marvel 3D Card Flip Module */
function MarvelCardFlipModule() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    { text: "I can do this all day.", who: "Steve Rogers | Marvel" },
    { text: "Hello, brother.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "I am Iron Man.", who: "Tony Stark | Marvel" },
    { text: "I volunteer as tribute!", who: "Katniss Everdeen | The Hunger Games" },
    { text: "Part of the journey is the end.", who: "Tony Stark | Marvel" },
    { text: "WICKED is good.", who: "WICKED | The Maze Runner" },
    { text: "That's my secret, Cap. I'm always angry.", who: "Bruce Banner | Marvel" },
    { text: "I was feeling epic.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "Genius, billionaire, playboy, philanthropist.", who: "Tony Stark | Marvel" },
    { text: "May the odds be ever in your favor.", who: "Effie Trinket | The Hunger Games" },
    { text: "I don't want to go.", who: "Peter Parker | Marvel" },
    { text: "Dear diary...", who: "Elena Gilbert | The Vampire Diaries" },
    { text: "I'm with you 'til the end of the line.", who: "Steve Rogers | Marvel" },
    { text: "Remember who the real enemy is.", who: "Haymitch Abernathy | The Hunger Games" },
    { text: "I love you 3000.", who: "Morgan Stark / Tony Stark | Marvel" },
    { text: "Great. We're all bloody inspired.", who: "Newt | The Maze Runner" },
    { text: "On your left.", who: "Sam Wilson | Marvel" },
    { text: "You want a love that consumes you.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "Dormammu, I've come to bargain.", who: "Doctor Strange | Marvel" },
    { text: "If we burn, you burn with us.", who: "Katniss Everdeen | The Hunger Games" },
    {
      text: "The price of freedom is high. It always has been. But it's a price I'm willing to pay.",
      who: "Captain America | Marvel",
    },
    { text: "Because I love you.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "Whatever it takes.", who: "Avengers | Marvel" },
    { text: "Fire is catching!", who: "Cinna | The Hunger Games" },
    { text: "I'm not sorry that I'm in love with you.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "Remember. Survive. Run.", who: "The Maze Runner" },
    { text: "We have a Hulk.", who: "Tony Stark | Marvel" },
    { text: "I do believe in killing the messenger. Know why? Because it sends a message.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "I understood that reference.", who: "Steve Rogers | Marvel" },
    { text: "Hope. It is the only thing stronger than fear.", who: "President Snow | The Hunger Games" },
    { text: "Compromise where you can. Where you can't, don't. Even if everyone is telling you to move, your job is to plant yourself like a tree, look them in the eye, and say, 'No, you move.'", who: "Sharon Carter on Steve Rogers | Marvel" },
    { text: "I'm selfish. I'm angry. I'm mean.", who: "Damon Salvatore | The Vampire Diaries" },
    { text: "Language!", who: "Steve Rogers | Marvel" },
    { text: "Nobody ever wins the Games.", who: "Haymitch Abernathy | The Hunger Games" },
    { text: "I will always choose you.", who: "Elena Gilbert | The Vampire Diaries" },
    { text: "Please, Tommy. Please.", who: "Newt | The Maze Runner" },
    { text: "It's okay to love them both.", who: "Katherine Pierce | The Vampire Diaries" },
    { text: "Avengers, assemble.", who: "Steve Rogers | Marvel" },
    { text: "Stay alive.", who: "Peeta Mellark | The Hunger Games" },
  ];

  const getCharacterBadgeClasses = (character: string): string => {
    const key = character.toLowerCase();
    if (key.includes("steve rogers") || key.includes("captain america")) {
      return "bg-blue-600/15 text-blue-800 border-blue-600/35";
    }
    if (key.includes("damon salvatore")) {
      return "bg-zinc-900/15 text-zinc-900 border-zinc-800/40";
    }
    if (key.includes("tony stark")) {
      return "bg-red-700/15 text-red-800 border-red-700/35";
    }
    if (key.includes("bruce banner")) {
      return "bg-emerald-700/15 text-emerald-800 border-emerald-700/35";
    }
    if (key.includes("sam wilson")) {
      return "bg-sky-700/15 text-sky-800 border-sky-700/35";
    }
    if (key.includes("peter parker")) {
      return "bg-rose-600/15 text-rose-800 border-rose-600/35";
    }
    if (key.includes("doctor strange")) {
      return "bg-violet-700/15 text-violet-800 border-violet-700/35";
    }
    if (key.includes("avengers")) {
      return "bg-indigo-700/15 text-indigo-800 border-indigo-700/35";
    }
    if (key.includes("elena gilbert")) {
      return "bg-rose-900/15 text-rose-900 border-rose-800/35";
    }
    if (key.includes("katherine pierce")) {
      return "bg-red-900/15 text-red-900 border-red-900/40";
    }
    if (key.includes("katniss everdeen")) {
      return "bg-orange-600/15 text-orange-800 border-orange-600/35";
    }
    if (key.includes("effie trinket")) {
      return "bg-fuchsia-700/15 text-fuchsia-800 border-fuchsia-700/35";
    }
    if (key.includes("haymitch abernathy")) {
      return "bg-amber-700/15 text-amber-900 border-amber-700/35";
    }
    if (key.includes("cinna")) {
      return "bg-yellow-700/15 text-yellow-900 border-yellow-700/40";
    }
    if (key.includes("president snow")) {
      return "bg-slate-600/15 text-slate-800 border-slate-500/40";
    }
    if (key.includes("peeta mellark")) {
      return "bg-amber-600/15 text-amber-800 border-amber-600/35";
    }
    if (key.includes("newt")) {
      return "bg-lime-800/15 text-lime-900 border-lime-800/35";
    }
    if (key.includes("wicked")) {
      return "bg-cyan-800/15 text-cyan-900 border-cyan-700/35";
    }
    return "bg-stone-700/15 text-stone-800 border-stone-600/35";
  };

  const currentQuote = quotes[quoteIndex];
  const currentCharacter = (
    currentQuote.who.includes("|")
      ? currentQuote.who.split("|")[0].trim()
      : currentQuote.who.trim()
  );
  const currentCharacterLabel = currentCharacter.toUpperCase();
  const characterBadgeClasses = getCharacterBadgeClasses(currentCharacter);

  const handleFlip = () => {
    if (isFlipped) {
      setQuoteIndex((i) => (i + 1) % quotes.length);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      onClick={handleFlip}
      className="perspective-1000 h-[280px] cursor-pointer select-none group"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative transform-style-3d rounded-xl"
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 backface-hidden rounded-xl p-6 bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-colors flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-xs uppercase tracking-wider font-semibold text-[var(--surface-plum)] shrink-0">
                Cinema &amp; Lore
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 rounded font-mono border font-bold flex items-center gap-1 truncate max-w-[60%] transition-colors ${characterBadgeClasses}`}>
                <span>★</span> <span className="truncate">{currentCharacterLabel}</span>
              </span>
            </div>
            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
              Quoting Movies By Heart
            </h3>
            <p className="text-xs text-[var(--text-primary)]/75 leading-relaxed">
              Iconic lines I can recite by heart — from Avengers and Mystic Falls to Panem and the Glade.
            </p>
          </div>

          <div className="p-3 rounded-lg panel-inset flex items-center justify-between">
            <span className="text-xs text-[var(--text-primary)]/80 font-serif italic truncate">
              &ldquo;{currentQuote.text}&rdquo;
            </span>
            <RotateCw className="w-4 h-4 text-[var(--accent-gold)] group-hover:rotate-180 transition-transform duration-500 shrink-0 ml-2" />
          </div>
        </div>

        {/* BACK FACE (180deg flipped) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl p-6 bg-[var(--surface-amethyst)] border-2 border-[var(--accent-gold)]/60 flex flex-col justify-between shadow-md">
          <div className="flex justify-between items-center gap-2 text-[10px] font-mono text-[var(--accent-gold)]">
            <span className="flex items-center gap-1 truncate">
              <span>★</span> <span className="truncate">{currentCharacterLabel}</span>
            </span>
            <span className="shrink-0">{quoteIndex + 1}/{quotes.length}</span>
          </div>

          <div className="text-center my-auto px-2">
            <p className="font-serif italic text-base sm:text-lg text-[var(--text-on-dark)] leading-snug">
              &ldquo;{currentQuote.text}&rdquo;
            </p>
            <span className="block text-xs font-mono text-[var(--accent-gold)] mt-3">
              — {currentQuote.who}
            </span>
          </div>

          <div className="text-center text-[10px] text-[var(--accent-gold)]/80">
            Tap to flip &amp; cycle next quote
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* 4. Walking Step Path — Cartographic Tracker */
function WalkingModule() {
  const [steps, setSteps] = useState(4200);

  return (
    <div
      onClick={() => setSteps((s) => s + 500)}
      className="rounded-xl p-6 bg-[var(--bg-base)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-all duration-300 relative overflow-hidden cursor-pointer group shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[var(--surface-forest)]">
          <Footprints className="w-5 h-5" />
          <span className="text-xs uppercase tracking-wider font-semibold">Wandering</span>
        </div>
        <span className="text-xs text-[var(--surface-forest)] font-mono px-2 py-0.5 rounded bg-[var(--bg-base)]/80">
          {steps.toLocaleString()} steps
        </span>
      </div>

      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
        Wandering Without a Map
      </h3>
      <p className="text-xs text-[var(--text-primary)]/75 leading-relaxed mb-4">
        Long solitary walks where my best ideas are born, observing small details, architecture, trees, and changing skies.
      </p>

      {/* Path Line Animation */}
      <div className="h-16 flex items-center justify-center relative panel-inset rounded-lg px-4">
        <svg viewBox="0 0 200 40" className="w-full h-10 overflow-visible">
          <path
            d="M 10 20 Q 50 5 90 25 T 180 15"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity={0.8}
          />
          <circle cx="180" cy="15" r="4" fill="var(--accent-gold)">
            <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
      <p className="text-center text-[11px] text-[var(--accent-gold)] font-medium mt-3">
        Click to take another stride
      </p>
    </div>
  );
}

/* 5. Pet Every Dog I See — Organic Rounded Container */
function DogPettingModule() {
  const [pets, setPets] = useState(0);
  const [tailWag, setTailWag] = useState(false);

  const handlePet = () => {
    setPets((p) => p + 1);
    setTailWag(true);
    setTimeout(() => setTailWag(false), 600);
  };

  return (
    <div
      onClick={handlePet}
      className="rounded-[32px] p-6 bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 transition-all duration-300 relative overflow-hidden cursor-pointer select-none group shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase tracking-wider font-semibold text-[var(--surface-plum)]">
          Universal Law
        </span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--accent-gold)] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)]">
          <Heart className="w-3.5 h-3.5 fill-current" />
          <span>{pets} pats</span>
        </div>
      </div>

      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
        Petting Every Dog I See
      </h3>
      <p className="text-xs text-[var(--text-primary)]/75 leading-relaxed mb-4">
        Non-negotiable. If there is a furry friend within a 100-meter radius, I will stop, ask, and give them the ear scratches they deserve.
      </p>

      {/* Dog Interactive visual */}
      <div className="h-16 flex items-center justify-center gap-3 panel-inset rounded-full py-2">
        <span className="text-3xl">🐕</span>
        <motion.span
          animate={{ rotate: tailWag ? [0, 25, -25, 20, 0] : [0, 8, -8, 0] }}
          transition={{ duration: 0.5, repeat: tailWag ? 2 : Infinity }}
          className="text-xl inline-block origin-bottom-left"
        >
          ✨
        </motion.span>
      </div>
      <p className="text-center text-[11px] text-[var(--accent-gold)] font-medium mt-3">
        Click to pet & wag tail
      </p>
    </div>
  );
}

/* 6. Poetry Notebook — Deckle-Edge Folded Stationery */
function PoetryModule() {
  const [verseIdx, setVerseIdx] = useState(0);
  const verses = [
    "I have a habit of turning random thoughts into entire stories in my head.",
    "Words give permanence to things the wind would otherwise steal.",
    "Observing quiet corners where memory chooses to settle.",
  ];

  return (
    <div
      onClick={() => setVerseIdx((v) => (v + 1) % verses.length)}
      className="rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm p-6 bg-[var(--bg-base)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-all duration-300 relative overflow-hidden cursor-pointer select-none group shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[var(--surface-plum)]">
          <BookOpen className="w-5 h-5" />
          <span className="text-xs uppercase tracking-wider font-semibold">Poetry & Words</span>
        </div>
        <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
      </div>

      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-2">
        Written in Ink & Moonlight
      </h3>
      <p className="text-xs text-[var(--text-primary)]/75 leading-relaxed mb-4">
        Capturing the fleeting emotions, thoughts, and unspoken beauty of ordinary afternoons.
      </p>

      <div className="p-4 rounded-md panel-inset min-h-[75px] flex items-center justify-center text-center perspective-1000 overflow-hidden">
        <motion.div
          key={verseIdx}
          initial={{ opacity: 0, rotateY: -28, x: 16 }}
          animate={{ opacity: 1, rotateY: 0, x: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left center" }}
        >
          <p className="font-serif italic text-sm text-[var(--text-primary)]">
            &ldquo;{verses[verseIdx]}&rdquo;
          </p>
        </motion.div>
      </div>
      <p className="text-center text-[11px] text-[var(--accent-gold)] font-medium mt-3">
        Tap to turn the page · {verseIdx + 1}/{verses.length}
      </p>
    </div>
  );
}

/* 7. Travelling Postcards Stack — Overlapping Physical Deck */
function TravellingCardStackModule() {
  const [cards, setCards] = useState([
    {
      id: "p1",
      place: "Kyoto, Japan",
      note: "Lantern-lit stone alleys, misty bamboo groves, and ancient wooden shrines smelling of cedar.",
      tag: "Wanderlust",
      year: "Dream Destination",
      rotation: "-rotate-2",
    },
    {
      id: "p2",
      place: "Amalfi Coast, Italy",
      note: "Pastel houses tumbling down sheer lemon-scented cliffs into sapphire Mediterranean sea waves.",
      tag: "Coastline",
      year: "Dream Destination",
      rotation: "rotate-2",
    },
    {
      id: "p3",
      place: "Himalayan Ridge",
      note: "Silent high-altitude passes, crisp pine scents, prayer flags, and skies unfiltered by city smog.",
      tag: "Mountains",
      year: "Soul Search",
      rotation: "-rotate-1",
    },
  ]);

  // Click top card to send to back (CardStack shuffle effect)
  const shuffleDeck = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <div className="rounded-2xl p-6 sm:p-8 bg-[var(--bg-base)] border border-[var(--border-subtle)] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div className="flex items-center gap-2.5 text-[var(--surface-plum)]">
          <Compass className="w-5 h-5 text-[var(--accent-gold)]" />
          <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Travelling & Postcards From the Future
          </h3>
        </div>
        <button
          onClick={shuffleDeck}
          className="text-xs text-[var(--accent-gold)] hover:underline flex items-center gap-1.5 cursor-pointer"
        >
          <span>Tap postcard to cycle deck</span>
          <RotateCw className="w-3 h-3" />
        </button>
      </div>

      {/* Overlapping Postcard Cards Grid / Stack */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            layout
            onClick={shuffleDeck}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`p-6 rounded-lg border cursor-pointer transition-all duration-300 relative shadow-md bg-[var(--surface-dusk)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)] ${
              i === 0 ? "border-[var(--accent-gold)] shadow-[0_4px_20px_var(--gold-glow)]" : ""
            }`}
          >
            {/* Airmail style header stamp */}
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-base)] border border-[var(--accent-gold)]/40 text-[var(--accent-gold)]">
                {card.tag}
              </span>
              <span className="text-[10px] font-mono text-[var(--text-primary)]/50 tracking-wider">
                AIRMAIL
              </span>
            </div>

            <h4 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-2">
              {card.place}
            </h4>
            <p className="text-xs text-[var(--text-primary)]/80 leading-relaxed font-serif italic">
              &ldquo;{card.note}&rdquo;
            </p>

            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex justify-between items-center text-[10px] text-[var(--text-primary)]/50 font-mono">
              <span>{card.year}</span>
              <span className="text-[var(--accent-gold)]">№ 0{i + 1}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
