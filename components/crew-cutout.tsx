"use client";
import * as React from "react";

import { CrewPhoto, crewPhoto } from "./crew-photo";

// Use exactly the same edge on the canvas, in server rendering and in the browser.
function paperEdge() {
  let d = "M-10 644",
    seed = 458;
  for (let x = 0; x <= 1612; x += 4) {
    seed = (seed * 16807) % 2147483647;
    const y =
      598 +
      18 * Math.sin(x * 0.011) +
      7 * Math.cos(x * 0.034) +
      4 * Math.sin(x * 0.06) +
      (seed / 2147483647) * 9;
    d += "L" + x + " " + Math.round(y);
  }
  return d + "V700H-5Z";
}
const tornEdge = paperEdge();

interface CrewProps {
  style?: React.CSSProperties;
  title?: boolean;
  note?: string;
  caption?: string;
  ink?: string;
  paper?: string;
  mono?: boolean;
  animate?: boolean;
  enlarge?: boolean;
}
const defaultCaption = "The DAO Community crew at VIT Chennai";

export default function CrewCutout({
  style,
  title = true,
  note = "That’s us!",
  caption = defaultCaption,
  ink = "#214cef",
  paper = "#faf9f5",
  mono = true,
  animate = true,
  enlarge = true,
}: CrewProps) {
  const container = React.useRef<HTMLElement>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const el = container.current;
    if (!el || !animate || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.draw = "true";
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.draw;
    };
  }, [animate]);
  const label = caption.trim() || defaultCaption;
  const group = (
    <svg viewBox="0 0 1600 640" role="img" aria-label={label}>
      <CrewPhoto border={paper} />
      <path d={tornEdge} fill={paper} />
    </svg>
  );
  return (
    <section
      ref={container}
      className="dao-portrait"
      aria-label="Community portrait"
      style={
        {
          width: "100%",
          overflow: "clip",
          background: paper,
          containerType: "inline-size",
          "--marker": ink,
          ...style,
        } as React.CSSProperties
      }
    >
      <div className="portraitArt">
        {title && (
          <h2 aria-label="The DAO Community">
            <svg
              aria-hidden="true"
              viewBox="0 0 1400 220"
              className="widePrint"
            >
              <text
                x="-4"
                y="212"
                fontSize="242"
                textLength="1406"
                lengthAdjust="spacingAndGlyphs"
              >
                THE DAO COMMUNITY
              </text>
              <path
                className="traced sketch"
                strokeWidth="8"
                pathLength="1"
                d="M482 3C389 -18 236 39 245 132S376 246 486 210C604 168 569 -39 405 -5Q341 6 302 28"
              />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 700 423" className="narrow">
              <text
                x="-4"
                y="202"
                fontSize="223"
                textLength="505"
                lengthAdjust="spacingAndGlyphs"
              >
                THE DAO
              </text>
              <text
                x="-4"
                y="418"
                fontSize="230"
                textLength="704"
                lengthAdjust="spacingAndGlyphs"
              >
                COMMUNITY
              </text>
              <path
                className="traced sketch"
                pathLength="1"
                strokeWidth="6"
                d="M436 5C360 -7 221 13 232 115S351 237 467 187C552 143 522 -19 355 7L311 15"
              />
            </svg>
          </h2>
        )}
        <div
          className={
            "portraitFrame" + (title ? "" : " solo") + (mono ? " mono" : "")
          }
        >
          {enlarge ? (
            <button
              type="button"
              className="portraitOpen"
              aria-haspopup="dialog"
              aria-label={"View full photo of " + label}
              onClick={() => dialog.current?.showModal()}
            >
              {group}
            </button>
          ) : (
            <div className="portraitOpen" style={{ cursor: "default" }}>
              {group}
            </div>
          )}
          <svg
            aria-hidden="true"
            className="sparks traced"
            viewBox="0 0 96 92"
            strokeWidth="9"
          >
            <path d="M87 36 68 5M61 57 8 34M54 80 22 87" />
          </svg>
          {note && (
            <div className="scribble" aria-hidden="true">
              <span className="widePrint">{note}</span>
              <span className="narrow">
                VIT
                <br />
                Chennai
              </span>
              <svg className="traced" viewBox="0 0 130 92" strokeWidth="4">
                <path
                  pathLength="1"
                  className="sketch"
                  d="M122 4Q107 68 10 61M36 39 6 61 41 79"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
      {enlarge && (
        <dialog
          ref={dialog}
          aria-label={label}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <div className="photoBar">
            <span>{label}</span>
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <img
            src={crewPhoto}
            alt={label}
            width="3200"
            height="2400"
            loading="lazy"
          />
        </dialog>
      )}
    </section>
  );
}
