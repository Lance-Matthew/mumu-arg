"use client";

type VideoFrameProps = {
  /** Google Drive (or any) URL the play button links to. */
  href: string;
  /** Accessible label for the play link. */
  label?: string;
};

export default function VideoFrame({ href, label = "Play tour video" }: VideoFrameProps) {
  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl border-[6px] border-[#1f2329] bg-[#34414d] p-4 shadow-[0_8px_12px_rgba(0,0,0,0.25)]">
      <div className="relative aspect-video border-[5px] border-[#1f2329] bg-black overflow-hidden">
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
            pointer-events: none;
          }
          .tv-play-button__triangle {
            display: block;
            width: 0;
            height: 0;
            margin-left: 6px;
            border-top: 13px solid transparent;
            border-bottom: 13px solid transparent;
            border-left: 20px solid #000;
            pointer-events: none;
          }
          .tv-play-link:hover .tv-play-button { transform: scale(1.08); filter: brightness(1.05); }
          .tv-play-link:active .tv-play-button { transform: scale(0.96); box-shadow: inset 2px 2px 0 #c9a227, inset -2px -2px 0 #fff6cc, 0 2px 0 #000; }
          .tv-play-link:focus-visible { outline: 3px solid #4cc2ff; outline-offset: -3px; }
          @media (prefers-reduced-motion: reduce) {
            .tv-play-button { transition: none; }
            .tv-play-link:hover .tv-play-button,
            .tv-play-link:active .tv-play-button { transform: none; }
          }
        `}</style>

        {/* Whole black screen is the clickable area */}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="tv-play-link absolute inset-0 z-20 flex items-center justify-center"
        >
          <span className="tv-play-button" aria-hidden="true">
            <span className="tv-play-button__triangle" />
          </span>
        </a>
      </div>
    </div>
  );
}