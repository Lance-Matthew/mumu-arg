"use client";

import Link from "next/link";

const ACCOUNT_VIDEO_URL =
  "https://drive.google.com/file/d/1WmgM4BTNtFrG5qzmW7T075q-wZGS-trr/view?usp=drive_link";

export default function StemAccountPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-black px-6 py-16">
      <div className="w-full max-w-5xl">
        <div className="group relative aspect-video w-full overflow-hidden bg-black">
          <a
            href={ACCOUNT_VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play account video"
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
        Back to Home
      </Link>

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