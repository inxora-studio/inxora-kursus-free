"use client";
import { useState } from "react";

export function InkStudy() {
  const [blue, setBlue] = useState(true);
  const [red, setRed] = useState(true);
  return (
    <figure className="study" data-motion="overprint">
      <div className="study-print" aria-hidden="true">
        <div className={"ink-shape blue-ink" + (blue ? " active" : "")} />
        <div className={"ink-shape red-ink" + (red ? " active" : "")} />
        <span className="registration tl" />
        <span className="registration br" />
      </div>
      <figcaption>
        <strong>Uji tumpang warna</strong>
        <div className="ink-controls" aria-label="Lapisan tinta">
          <button
            type="button"
            aria-pressed={blue}
            onClick={() => setBlue(!blue)}
          >
            <i className="blue-dot" />
            Biru
          </button>
          <button type="button" aria-pressed={red} onClick={() => setRed(!red)}>
            <i className="red-dot" />
            Merah
          </button>
        </div>
      </figcaption>
      <span className="sr-only" aria-live="polite">
        {blue && red
          ? "Kedua tinta bertumpuk di tengah."
          : blue
            ? "Hanya lapisan biru terlihat."
            : red
              ? "Hanya lapisan merah terlihat."
              : "Kedua lapisan tinta diangkat."}
      </span>
    </figure>
  );
}
