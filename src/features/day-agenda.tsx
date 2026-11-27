"use client";
import { useState } from "react";
import Link from "next/link";
import { workshops } from "@/content/workshops";
import { school } from "@/config/school";
import { SessionInquiry } from "./session-inquiry";
const slots = workshops.flatMap((course) =>
  course.sessions.map((session) => ({ ...session, course })),
);
const days = Array.from(new Set(slots.map((s) => s.day)));
export function DayAgenda() {
  const [day, setDay] = useState("");
  const shown = day ? [day] : days;
  return (
    <section className="day-agenda" aria-label="Kalender kelas">
      <div className="day-filter" aria-label="Saring berdasarkan hari">
        {["", ...days].map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={d === day}
            onClick={() => setDay(d)}
          >
            {d || "Semua hari"}
          </button>
        ))}
      </div>
      {shown.length === 0 && <p>Jadwal program berikutnya sedang disiapkan.</p>}
      <div aria-live="polite">
        {shown.map((d) => (
          <section key={d} className="day-sheet">
            <h3>{d}</h3>
            <div>
              {slots
                .filter((s) => s.day === d)
                .sort((a, b) => a.time.localeCompare(b.time))
                .map((s) => (
                  <div className="day-slot" key={s.course.id + s.time}>
                    <div>
                      <span>
                        {s.time} {school.timezone}
                      </span>
                      <Link href={"/kelas/" + s.course.id}>
                        {s.course.title}
                      </Link>
                    </div>
                    <SessionInquiry
                      course={s.course.title}
                      session={s.day + ", " + s.time + " " + school.timezone}
                    />
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
