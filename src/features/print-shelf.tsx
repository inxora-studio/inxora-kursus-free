"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { school } from "@/config/school";
export function PrintShelf() {
  const [index, setIndex] = useState(0);
  const [turned, setTurned] = useState(false);
  const items = school.prints;
  if (!items.length) return null;
  const selected = items[index] ?? items[0];
  const back = items[(index + 1) % items.length];
  function turn(step: number) {
    setTurned(true);
    setIndex((current) => (current + step + items.length) % items.length);
  }
  return (
    <div className="shelf">
      <div className="display-well">
        <div className="back-print" aria-hidden="true">
          <Image
            src={back.image}
            alt=""
            width={480}
            height={340}
            sizes="28vw"
          />
        </div>
        <figure
          className="edition-print"
          data-turned={turned || undefined}
          key={selected.title}
        >
          <Image
            src={selected.image}
            alt={selected.alt}
            width={960}
            height={640}
            sizes="(max-width:750px) 90vw, 52vw"
            preload={index === 0}
          />
          <figcaption>
            {selected.title}
            <span>{selected.technique}</span>
          </figcaption>
        </figure>
      </div>
      <div className="shelf-controls">
        <Link href="/galeri">Buka galeri</Link>
        <div>
          <button
            type="button"
            aria-label="Karya sebelumnya"
            onClick={() => turn(-1)}
          >
            ←
          </button>
          <span aria-live="polite">
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            aria-label="Karya berikutnya"
            onClick={() => turn(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
