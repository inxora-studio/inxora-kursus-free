"use client";
import { useState } from "react";
import { checklist } from "@/content/guides";
export function Preparation() {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <section className="checklist" aria-label="Daftar persiapan">
      <div className="check-count" role="status">
        {checked.length} dari {checklist.length} siap
      </div>
      {checklist.map(([title, note]) => (
        <label key={title}>
          <input
            type="checkbox"
            checked={checked.includes(title)}
            onChange={() =>
              setChecked((previous) =>
                previous.includes(title)
                  ? previous.filter((x) => x !== title)
                  : [...previous, title],
              )
            }
          />
          <span>
            <strong>{title}</strong>
            <span>{note}</span>
          </span>
        </label>
      ))}
      {checked.length > 0 && (
        <button className="low-link" onClick={() => setChecked([])}>
          Mulai lagi
        </button>
      )}
    </section>
  );
}
