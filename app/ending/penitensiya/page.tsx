"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const ENDING_VIDEO_URL =
  "https://drive.google.com/file/d/1828OGqh2LiezksUu0Xj6hSW9rq8_iGNp/view?usp=sharing";

export default function GreenEndingPage() {
  const [showCert, setShowCert] = useState(true);

  // Auto-hide the certificate after 5 seconds
  useEffect(() => {
    if (!showCert) return;
    const t = setTimeout(() => setShowCert(false), 5000);
    return () => clearTimeout(t);
  }, [showCert]);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-black px-6 py-16">
      <div className="w-full max-w-5xl">
        <div className="group relative aspect-video w-full overflow-hidden bg-black">
          <a
            href={ENDING_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play ending video"
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <span className="tv-play-button" aria-hidden="true">
              <span className="tv-play-button__triangle" />
            </span>
          </a>
        </div>
      </div>

      <Link
        href="/"
        className="mt-10 inline-block border-2 border-[#8cc152] bg-[#8cc152] px-8 py-2 font-mono text-sm font-bold tracking-wide text-black transition-colors hover:bg-[#a6cf6e] hover:border-[#a6cf6e] active:translate-y-[1px]"
      >
        Home
      </Link>

      {/* Certificate popup — matches the video frame width, auto-hides after 5s */}
      {showCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-6"
          onClick={() => setShowCert(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* X button */}
            <button
              type="button"
              onClick={() => setShowCert(false)}
              aria-label="Close certificate"
              className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-black bg-[#ffe793] text-black shadow-[3px_4px_0_rgba(0,0,0,0.4)] transition-transform hover:scale-110"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* Certificate image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-[6px] border-[#1f2329] bg-black shadow-[0_8px_12px_rgba(0,0,0,0.25)]">
              <Image
                src="/images/cert.png"
                alt="Certificate"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
        .tv-play-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border-radius: 9999px;
          border: 3px solid #000;
          background: radial-gradient(circle at 35% 30%, #ffe793, #ffd23f 70%, #c9a227 100%);
          box-shadow: inset -2px -2px 0 #c9a227, inset 2px 2px 0 #fff6cc, 0 4px 0 #000;
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .tv-play-button__triangle {
          display: block;
          width: 0;
          height: 0;
          margin-left: 6px;
          border-top: 13px solid transparent;
          border-bottom: 13px solid transparent;
          border-left: 20px solid #000;
        }
        a:hover .tv-play-button { transform: scale(1.08); filter: brightness(1.05); }
        a:active .tv-play-button { transform: scale(0.96); box-shadow: inset 2px 2px 0 #c9a227, inset -2px -2px 0 #fff6cc, 0 2px 0 #000; }
        a:focus-visible .tv-play-button { outline: 3px solid #4cc2ff; outline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) {
          .tv-play-button { transition: none; }
          a:hover .tv-play-button,
          a:active .tv-play-button { transform: none; }
        }
      `}</style>
    </main>
  );
}