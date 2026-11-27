"use client";

import { useEffect, useRef, useState } from "react";
import { createGuardianAudio, playGuardianRun, type GuardianAudio } from "./gridGuardianSound";
import styles from "./GridGuardian.module.css";

/** One run of the animation, in milliseconds. It replays after this, until paused. */
const LOOP_MS = 14200;

/**
 * The Grid Guardian: an armoured engineer walks a power line, turning each pylon
 * into a cloud server, then raises a least-privilege shield to block a prompt
 * injection. Pure SVG and CSS. Visitors who reduce motion see the final frame.
 * Sound is off until a visitor turns it on.
 */
export function GridGuardian() {
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const audio = useRef<GuardianAudio | null>(null);

  // Replay from the start at the end of each run while playing.
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setRun((n) => n + 1), LOOP_MS);
    return () => window.clearTimeout(timer);
  }, [paused, run]);

  // Play the soundtrack alongside each run.
  useEffect(() => {
    if (!sound || paused || !audio.current) return;
    const track = playGuardianRun(audio.current);
    return () => track.disconnect();
  }, [sound, paused, run]);

  // Release the audio device when leaving the page.
  useEffect(() => () => void audio.current?.context.close(), []);

  const togglePlay = () => {
    // Playing again starts from the beginning so sound and picture stay in step.
    if (paused) setRun((n) => n + 1);
    setPaused(!paused);
  };

  const toggleSound = () => {
    if (sound) {
      setSound(false);
      return;
    }
    audio.current ??= createGuardianAudio();
    if (!audio.current) return;
    void audio.current.context.resume();
    setSound(true);
    setPaused(false);
    setRun((n) => n + 1);
  };

  return (
    <figure className={styles.figure}>
      <div className={styles.stage}>
        <svg
          key={run}
          viewBox="0 0 640 400"
          role="img"
          aria-label="Animated intro: an armoured Grid Guardian walks along a power line, turning each pylon into a cloud server, then raises a least-privilege shield to block a prompt-injection attack"
          className={`${styles.svg} ${paused ? styles.paused : ""}`}
        >
        <defs>
        <radialGradient id="gg-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FF9900" stopOpacity=".55"/><stop offset="100%" stopColor="#FF9900" stopOpacity="0"/></radialGradient>
        <linearGradient id="gg-armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34475E"/><stop offset="100%" stopColor="#1A2533"/></linearGradient>
        <linearGradient id="gg-shield" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFC46B"/><stop offset="100%" stopColor="#EC7211"/></linearGradient>
        </defs>
        <g className={styles.scene}>
        <g stroke="rgba(108,182,255,.10)" strokeWidth="1">
        <path d="M0 300 L640 300 M0 330 L640 330 M0 368 L640 368 M320 300 L-200 400 M320 300 L40 400 M320 300 L220 400 M320 300 L420 400 M320 300 L600 400 M320 300 L840 400"/>
        </g>
        <circle cx="90" cy="60" r="1.2" fill="#9BA7B6"/><circle cx="210" cy="40" r="1" fill="#9BA7B6"/><circle cx="380" cy="70" r="1.3" fill="#9BA7B6"/><circle cx="520" cy="36" r="1" fill="#9BA7B6"/><circle cx="600" cy="90" r="1.2" fill="#9BA7B6"/>
        <line x1="0" y1="300" x2="640" y2="300" stroke="#2C3A4D" strokeWidth="2"/>

        <path className={styles.wire} d="M0 222 Q75 236 150 214 Q220 236 290 214 Q350 236 410 214 Q500 240 640 226" fill="none" stroke="#6E7C8E" strokeWidth="1.2"/>
        <path className={styles.fiber} d="M0 222 Q75 236 150 214 Q220 236 290 214 Q350 236 410 214 Q500 240 640 226" fill="none" stroke="#FF9900" strokeWidth="1.6" strokeDasharray="6 8"/>

        <g transform="translate(150 300)"><g className={`${styles.pylon} ${styles.p1}`}><path d="M-16 0 L0 -88 L16 0 M-11 -28 L11 -28 M-7 -52 L7 -52 M-22 -74 L22 -74 M-16 0 L7 -52 M16 0 L-7 -52" fill="none" stroke="#8D99A8" strokeWidth="2"/></g><g className={`${styles.server} ${styles.s1}`}><rect x="-18" y="-76" width="36" height="76" rx="4" fill="#192534" stroke="#FF9900" strokeWidth="1.5"/><path d="M-12 -60 H12 M-12 -44 H12 M-12 -28 H12 M-12 -12 H12" stroke="#3B4A5E" strokeWidth="2"/><circle className={styles.led} cx="9" cy="-66" r="2" fill="#3FD07A"/><path d="M-16 -88 a9 9 0 0 1 16 -6 a8 8 0 0 1 14 8 a6 6 0 0 1 -2 11 h-26 a7 7 0 0 1 -2 -13z" fill="#FF9900"/></g><circle className={`${styles.flash} ${styles.f1}`} r="34" fill="url(#gg-glow)"/></g>
        <g transform="translate(290 300)"><g className={`${styles.pylon} ${styles.p2}`}><path d="M-16 0 L0 -88 L16 0 M-11 -28 L11 -28 M-7 -52 L7 -52 M-22 -74 L22 -74 M-16 0 L7 -52 M16 0 L-7 -52" fill="none" stroke="#8D99A8" strokeWidth="2"/></g><g className={`${styles.server} ${styles.s2}`}><rect x="-18" y="-76" width="36" height="76" rx="4" fill="#192534" stroke="#FF9900" strokeWidth="1.5"/><path d="M-12 -60 H12 M-12 -44 H12 M-12 -28 H12 M-12 -12 H12" stroke="#3B4A5E" strokeWidth="2"/><circle className={styles.led} cx="9" cy="-66" r="2" fill="#3FD07A"/><path d="M-16 -88 a9 9 0 0 1 16 -6 a8 8 0 0 1 14 8 a6 6 0 0 1 -2 11 h-26 a7 7 0 0 1 -2 -13z" fill="#FF9900"/></g><circle className={`${styles.flash} ${styles.f2}`} r="34" fill="url(#gg-glow)"/></g>
        <g transform="translate(410 300)"><g className={`${styles.pylon} ${styles.p3}`}><path d="M-16 0 L0 -88 L16 0 M-11 -28 L11 -28 M-7 -52 L7 -52 M-22 -74 L22 -74 M-16 0 L7 -52 M16 0 L-7 -52" fill="none" stroke="#8D99A8" strokeWidth="2"/></g><g className={`${styles.server} ${styles.s3}`}><rect x="-18" y="-76" width="36" height="76" rx="4" fill="#192534" stroke="#FF9900" strokeWidth="1.5"/><path d="M-12 -60 H12 M-12 -44 H12 M-12 -28 H12 M-12 -12 H12" stroke="#3B4A5E" strokeWidth="2"/><circle className={styles.led} cx="9" cy="-66" r="2" fill="#3FD07A"/><path d="M-16 -88 a9 9 0 0 1 16 -6 a8 8 0 0 1 14 8 a6 6 0 0 1 -2 11 h-26 a7 7 0 0 1 -2 -13z" fill="#FF9900"/></g><circle className={`${styles.flash} ${styles.f3}`} r="34" fill="url(#gg-glow)"/></g>

        <g transform="translate(0 300)"><g className={styles.walk}>
        <ellipse cx="0" cy="2" rx="40" ry="6" fill="rgba(0,0,0,.45)"/>
        <ellipse className={styles.aura} cx="0" cy="-80" rx="70" ry="90" fill="url(#gg-glow)" opacity=".35"/>
        <g className={styles.bob}>
        <g className={styles.legL}><rect x="-17" y="-64" width="13" height="58" rx="4" fill="url(#gg-armor)" stroke="#4A5D75"/><path d="M-15 -36 H-6" stroke="#FF9900" strokeWidth="1.5"/><rect x="-20" y="-8" width="18" height="9" rx="3" fill="#141C28" stroke="#FF9900" strokeWidth="1"/></g>
        <g className={styles.legR}><rect x="4" y="-64" width="13" height="58" rx="4" fill="url(#gg-armor)" stroke="#4A5D75"/><path d="M6 -36 H15" stroke="#FF9900" strokeWidth="1.5"/><rect x="2" y="-8" width="18" height="9" rx="3" fill="#141C28" stroke="#FF9900" strokeWidth="1"/></g>
        <g className={styles.armL}><rect x="-48" y="-124" width="12" height="54" rx="5" fill="url(#gg-armor)" stroke="#4A5D75"/><rect x="-50" y="-74" width="16" height="12" rx="4" fill="#232F3E" stroke="#FF9900" strokeWidth="1"/></g>
        <path d="M-36 -130 L36 -130 L26 -62 L-26 -62 Z" fill="url(#gg-armor)" stroke="#4A5D75" strokeWidth="1.5"/>
        <path d="M0 -106 L-20 -124 M0 -106 L20 -124 M0 -94 L-14 -70 M0 -94 L14 -70" stroke="#FF9900" strokeWidth="1.4" opacity=".85"/>
        <path className={styles.core} d="M0 -112 l8 4.6 v9.2 l-8 4.6 l-8 -4.6 v-9.2z" fill="#FF9900" stroke="#FFD59A" strokeWidth="1"/>
        <rect x="-46" y="-138" width="26" height="16" rx="6" fill="#2C3A4D" stroke="#FF9900" strokeWidth="1.2"/>
        <rect x="20" y="-138" width="26" height="16" rx="6" fill="#2C3A4D" stroke="#FF9900" strokeWidth="1.2"/>
        <path d="M-15 -140 Q-16 -166 0 -168 Q16 -166 15 -140 Z" fill="url(#gg-armor)" stroke="#4A5D75" strokeWidth="1.5"/>
        <rect className={styles.visor} x="-11" y="-156" width="22" height="5" rx="2.5" fill="#FF9900"/>
        <path d="M0 -168 L0 -176" stroke="#FF9900" strokeWidth="2"/>
        <g className={styles.armR}><rect x="36" y="-124" width="12" height="54" rx="5" fill="url(#gg-armor)" stroke="#4A5D75"/><rect x="34" y="-74" width="16" height="12" rx="4" fill="#232F3E" stroke="#FF9900" strokeWidth="1"/></g>
        <g className={styles.shield}><path d="M78 -128 l32 18.5 v37 l-32 18.5 l-32 -18.5 v-37z" fill="url(#gg-shield)" stroke="#FFE2B0" strokeWidth="2" style={{ filter: "drop-shadow(0 0 14px rgba(255,153,0,.8))" }}/><path d="M78 -112 v10 M70 -102 h16 v14 h-16z" fill="none" stroke="#16191F" strokeWidth="2.5" strokeLinejoin="round"/><text x="78" y="-72" textAnchor="middle" fill="#16191F" style={{ font: "800 6.5px var(--font-sans)", letterSpacing: ".04em" }}>LEAST PRIVILEGE</text></g>
        </g>
        </g></g>

        <g className={styles.attack}><rect x="600" y="196" width="40" height="16" rx="8" fill="#D91515"/><path d="M600 204 h-40" stroke="#FF8A80" strokeWidth="3" strokeDasharray="4 5"/><text x="560" y="156" textAnchor="middle" fill="#FF8A80" style={{ font: "600 10px var(--font-mono)" }}>&quot;ignore previous instructions&quot;</text></g>
        <circle className={styles.burst} cx="575" cy="204" r="20" fill="none" stroke="#FFD59A" strokeWidth="4"/>
        <text className={styles.blocked} x="575" y="168" textAnchor="middle" fill="#3FD07A" style={{ font: "800 14px var(--font-mono)", letterSpacing: ".08em" }}>BLOCKED</text>

        <g className={styles.title}><text x="320" y="78" textAnchor="middle" fill="#FFFFFF" style={{ font: "500 30px var(--font-serif)" }}>From control systems</text><text x="320" y="114" textAnchor="middle" fill="#FF9900" style={{ font: "italic 400 30px var(--font-serif)" }}>to cloud systems.</text></g>
        <text className={styles.cap1} x="24" y="34" fill="#8D99A8" style={{ font: "700 11px var(--font-mono)", letterSpacing: ".08em" }}>THE GRID GUARDIAN</text>
        </g>
        </svg>
        <div className={styles.controls}>
          <button type="button" className={styles.control} onClick={togglePlay} aria-pressed={paused}>
            {paused ? "Play intro" : "Pause intro"}
          </button>
          <button type="button" className={styles.control} onClick={toggleSound} aria-pressed={sound}>
            {sound ? "Mute" : "Enable sound"}
          </button>
        </div>
      </div>
      <figcaption className={styles.caption}>The Grid Guardian: 14 seconds, from pylons to servers. Optional.</figcaption>
    </figure>
  );
}
