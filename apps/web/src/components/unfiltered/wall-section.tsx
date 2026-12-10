"use client";

import React, { useState, useEffect } from "react";
import { MessageSquareHeart, Send, CheckCircle2, User, EyeOff } from "lucide-react";
import { ParticleButton } from "@/components/kokonutui/particle-button";
import { motion } from "motion/react";

interface WallNote {
  id: string;
  name: string | null;
  message: string;
  createdAt: string;
  tilt: string;
}

const initialNotes: WallNote[] = [
  {
    id: "1",
    name: "A fellow wanderer",
    message: "Your writing on ordinary afternoons resonated deeply. Keep observing the little things.",
    createdAt: "Yesterday",
    tilt: "-rotate-1 sm:-rotate-2",
  },
  {
    id: "2",
    name: null, // anonymous
    message: "Pet every dog you see! That is the single best rule for a happy life.",
    createdAt: "3 days ago",
    tilt: "rotate-1 sm:rotate-1.5",
  },
  {
    id: "3",
    name: "Kavya",
    message: "The Water Lily Pond palette is so fresh and cheerful. Loved reading your stories here.",
    createdAt: "Last week",
    tilt: "-rotate-1",
  },
];

const tilts = ["-rotate-1 sm:-rotate-2", "rotate-1 sm:rotate-1.5", "-rotate-1", "rotate-2"];

export function WallSection() {
  const [notes, setNotes] = useState<WallNote[]>(initialNotes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notesLoading, setNotesLoading] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/wall")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.notes && Array.isArray(data.notes) && data.notes.length > 0) {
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
    <section id="wall" className="py-24 px-4 sm:px-6 lg:px-8 section-base relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column: Deep Plum panel */}
          <div className="lg:col-span-5 rounded-2xl p-6 sm:p-7 bg-[var(--surface-plum)] border border-[var(--accent-secondary)]/35 shadow-lg relative">
            <h3 className="font-serif text-xl font-medium text-[var(--text-on-dark)] flex items-center gap-2 mb-4">
              <MessageSquareHeart className="w-5 h-5 text-[var(--accent-gold)]" />
              Pin a Note
            </h3>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#271B36]/65 border border-[var(--accent-gold)]/40 text-center">
                <CheckCircle2 className="w-8 h-8 text-[var(--accent-gold)] mx-auto mb-2" />
                <h4 className="font-serif text-lg font-medium text-[var(--text-on-dark)]">
                  Note Received!
                </h4>
                <p className="text-xs text-[var(--text-on-dark)]/80 mt-1 leading-relaxed">
                  Your message has been placed in Samritha&apos;s mailbox. Once approved by moderation, it will appear on the wall. ✨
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

          {/* Organic Pinboard Staggered Notes Column: Thoughtful distribution of Forest Green, Warm Ivory, Periwinkle & Deep Purple */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            {notesLoading ? (
              <div className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-8 text-center text-sm text-[var(--text-primary)]/70">
                Loading notes from the wall…
              </div>
            ) : notes.length === 0 ? (
              <div className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-8 text-center text-sm text-[var(--text-primary)]/70">
                No notes pinned yet — be the first to leave one!
              </div>
            ) : (
            notes.map((note, idx) => {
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
                whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className={`p-6 rounded-xl ${cardSurface} border shadow-md hover:border-[var(--accent-gold)] hover:shadow-xl transition-all duration-300 relative group cursor-default transform ${note.tilt}`}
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
            })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
