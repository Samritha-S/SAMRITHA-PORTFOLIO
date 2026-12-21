"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { MessageSquareHeart, Send, CheckCircle2, User, EyeOff, ChevronLeft, ChevronRight } from "lucide-react";
import { ParticleButton } from "@/components/kokonutui/particle-button";
import { motion } from "motion/react";

interface WallNote {
  id: string;
  name: string | null;
  message: string;
  createdAt: string;
  tilt: string;
}

const tilts = ["-rotate-1 sm:-rotate-2", "rotate-1 sm:rotate-1.5", "-rotate-1", "rotate-2"];

export function WallSection() {
  const [notes, setNotes] = useState<WallNote[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notesLoading, setNotesLoading] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollHints = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollHints();
    window.addEventListener("resize", updateScrollHints);
    return () => window.removeEventListener("resize", updateScrollHints);
  }, [notes, updateScrollHints]);

  const scrollWall = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "right" ? 310 : -310,
      behavior: "smooth",
    });
  };

  const handleTrackWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const atStart = el.scrollLeft <= 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return;

    e.preventDefault();
    el.scrollLeft += e.deltaY;
  };

  useEffect(() => {
    let active = true;
    fetch("/api/wall")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.notes && Array.isArray(data.notes)) {
          setNotes(
            data.notes.map((n: { id: string; name: string | null; message: string; created_at?: string }, i: number) => ({
              id: n.id,
              name: n.name,
              message: n.message,
              createdAt: n.created_at ? new Date(n.created_at).toLocaleDateString() : "Recently",
              tilt: tilts[i % tilts.length],
            }))
          );
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setNotesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent bot prevention
    if (!message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/wall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: isAnonymous ? null : (name.trim() || null),
          message: message.trim(),
          honeypot,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Could not post your note right now.");
      }
      setSubmitted(true);
      setMessage("");
      setName("");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not post your note right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="wall" className="py-24 section-base relative overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-[var(--accent-gold)] font-medium">
            Community & Notes
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] mt-3">
            The Wall of Little Notes
          </h2>
          <div className="gold-hairline w-24 mx-auto mt-4" />
          <p className="text-sm text-[var(--text-primary)]/80 max-w-lg mx-auto mt-4 leading-relaxed">
            Leave a thought, a quote, a memory, or just say hello. You can sign your name or leave it completely anonymous.
          </p>
        </div>
      </div>

      {/* Full-bleed Pinboard Stage: Notes span the entire section behind the floating Pin a Note box */}
      <div className="relative w-full">
        {/* Controls strip positioned cleanly to the right of the floating form on desktop */}
        {!notesLoading && notes.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-3">
            <div className="lg:pl-[440px] flex items-center justify-between">
              <span className="text-xs font-mono text-[var(--text-primary)]/65">
                {notes.length} {notes.length === 1 ? "note" : "notes"} pinned
                {canScrollRight ? " • scroll right →" : ""}
              </span>
              {(canScrollLeft || canScrollRight) && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollWall("left")}
                    disabled={!canScrollLeft}
                    aria-label="Scroll notes left"
                    className="w-7 h-7 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-gold)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollWall("right")}
                    disabled={!canScrollRight}
                    aria-label="Scroll notes right"
                    className="w-7 h-7 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-gold)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="relative lg:min-h-[470px] flex flex-col lg:block">
          {/* Soft aesthetic fade layer: notes dissolve smoothly as they slide behind the Pin a Note box and never peek out on the left */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 z-[18] w-[calc(max(2rem,(100vw-72rem)/2+2rem)+420px)] bg-gradient-to-r from-[var(--bg-base)] via-[var(--bg-base)] via-[84%] to-transparent"
          />

          {/* Floating Pin a Note Dialogue Box (sits cleanly above the scrolling wall on desktop) */}
          <div className="px-4 sm:px-6 lg:px-0 lg:absolute lg:inset-y-0 lg:left-0 lg:right-0 lg:pointer-events-none z-20 flex items-start mb-8 lg:mb-0">
            <div className="w-full max-w-md mx-auto lg:max-w-6xl lg:px-8">
              <div className="lg:w-[395px] lg:pointer-events-auto rounded-2xl p-6 sm:p-7 bg-[var(--surface-plum)] border border-[var(--accent-secondary)]/35 shadow-[0_24px_60px_-15px_rgba(24,14,36,0.55)] relative lg:mt-4">
                <h3 className="font-serif text-xl font-medium text-[var(--text-on-dark)] flex items-center gap-2 mb-4">
                  <MessageSquareHeart className="w-5 h-5 text-[var(--accent-gold)]" />
                  Pin a Note
                </h3>

                {submitted ? (
                  <div className="p-6 rounded-xl bg-[#271B36]/65 border border-[var(--accent-gold)]/40 text-center">
                    <CheckCircle2 className="w-8 h-8 text-[var(--accent-gold)] mx-auto mb-2" />
                    <h4 className="font-serif text-lg font-medium text-[var(--text-on-dark)]">
                      Note Pinned!
                    </h4>
                    <p className="text-xs text-[var(--text-on-dark)]/80 mt-1 leading-relaxed">
                      Your note is now live on the wall. ✨
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-xs text-[var(--accent-gold)] font-medium underline cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Honeypot field for bot protection */}
                    <input
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* Anonymous toggle */}
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#271B36]/65 border border-[var(--accent-gold)]/30 text-xs">
                      <span className="text-[var(--text-on-dark)]/85 font-medium">Post identity:</span>
                      <button
                        type="button"
                        onClick={() => setIsAnonymous(!isAnonymous)}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3D2B52]/80 border border-[var(--accent-gold)]/40 text-xs text-[var(--text-on-dark)] font-medium hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
                      >
                        {isAnonymous ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Anonymous
                          </>
                        ) : (
                          <>
                            <User className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> With Name
                          </>
                        )}
                      </button>
                    </div>

                    {!isAnonymous && (
                      <div>
                        <label className="block text-xs font-medium text-[var(--text-on-dark)]/90 mb-1">
                          Your Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Sam or Fellow Reader"
                          className="w-full px-4 py-2 text-sm rounded-xl bg-[#271B36]/65 border border-[var(--accent-gold)]/30 text-[var(--text-on-dark)] placeholder-[var(--text-on-dark)]/45 focus:outline-none focus:border-[var(--accent-gold)] transition-colors"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-medium text-[var(--text-on-dark)]/90 mb-1">
                        Your Note *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a thought, book recommendation, or kind word..."
                        className="w-full px-4 py-2 text-sm rounded-xl bg-[#271B36]/65 border border-[var(--accent-gold)]/30 text-[var(--text-on-dark)] placeholder-[var(--text-on-dark)]/45 focus:outline-none focus:border-[var(--accent-gold)] transition-colors resize-none"
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs text-red-200 bg-red-950/50 border border-red-400/40 rounded-lg px-3 py-2">
                        {submitError}
                      </p>
                    )}

                    <ParticleButton
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[var(--surface-muted-sage)] text-[var(--text-dark)] font-semibold border-none hover:brightness-105"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? "Sending..." : "Leave Note on Wall"}</span>
                    </ParticleButton>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Full-width Horizontal Pinboard Track (glides behind the Pin a Note card) */}
          <div className="relative z-10 w-full">
            {notesLoading ? (
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:ml-[440px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-8 text-center text-sm text-[var(--text-primary)]/70">
                  Loading notes from the wall…
                </div>
              </div>
            ) : notes.length === 0 ? (
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:ml-[440px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-8 text-center text-sm text-[var(--text-primary)]/70">
                  No notes pinned yet — be the first to leave one!
                </div>
              </div>
            ) : (
              <div
                ref={trackRef}
                onScroll={updateScrollHints}
                onWheel={handleTrackWheel}
                className={
                  notes.length >= 4
                    ? "grid grid-rows-2 grid-flow-col auto-cols-[260px] sm:auto-cols-[290px] gap-6 overflow-x-auto snap-x snap-proximity pt-6 pb-8 px-4 sm:px-6 lg:pl-[calc(max(2rem,(100vw-72rem)/2+2rem)+435px)] lg:scroll-pl-[calc(max(2rem,(100vw-72rem)/2+2rem)+435px)] lg:pr-12 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                    : "flex gap-6 overflow-x-auto snap-x snap-proximity pt-6 pb-8 px-4 sm:px-6 lg:pl-[calc(max(2rem,(100vw-72rem)/2+2rem)+435px)] lg:scroll-pl-[calc(max(2rem,(100vw-72rem)/2+2rem)+435px)] lg:pr-12 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                }
              >
                {notes.map((note, idx) => {
                  const mod = idx % 4;
                  const isLight = mod === 1 || mod === 2;
                  const cardSurface =
                    mod === 0
                      ? "bg-[var(--surface-forest)] text-[var(--text-on-dark)] border-[var(--accent-gold)]/30"
                      : mod === 1
                        ? "bg-[var(--bg-base)] text-[var(--text-primary)] border-[var(--border-subtle)]"
                        : mod === 2
                          ? "bg-[var(--surface-lavender)] text-[var(--text-primary)] border-[var(--accent-primary)]/25"
                          : "bg-[var(--surface-plum)] text-[var(--text-on-dark)] border-[var(--accent-secondary)]/35";

                  return (
                    <motion.div
                      key={note.id}
                      whileHover={{ scale: 1.03, rotate: 0, zIndex: 15 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className={`p-6 rounded-xl ${cardSurface} border shadow-md hover:border-[var(--accent-gold)] hover:shadow-xl transition-all duration-300 relative group cursor-default transform ${note.tilt} snap-start ${notes.length < 4 ? "shrink-0 w-[260px] sm:w-[290px]" : ""}`}
                    >
                      {/* Antique Gold Pushpin Header Dot */}
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--accent-gold)] shadow-md border-2 border-[var(--bg-base)]" />

                      <div className="flex justify-between items-center mb-3 pt-1">
                        <span className={`text-xs font-semibold font-mono ${isLight ? "text-[var(--surface-plum)]" : "text-[var(--accent-gold)]"}`}>
                          {note.name ? note.name : "Anonymous Wanderer"}
                        </span>
                        <span className={`text-[10px] font-medium ${isLight ? "text-[var(--text-primary)]/65" : "text-[var(--text-on-dark)]/60"}`}>
                          {note.createdAt}
                        </span>
                      </div>
                      <p className={`font-serif text-sm sm:text-base leading-relaxed italic ${isLight ? "text-[var(--text-primary)]" : "text-[var(--text-on-dark)]"}`}>
                        &ldquo;{note.message}&rdquo;
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
