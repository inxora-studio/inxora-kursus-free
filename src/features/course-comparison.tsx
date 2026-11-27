"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { lessonNotes } from "@/content/lessons";
import { studies } from "@/content/fieldbook";
import { workshops } from "@/content/workshops";
import { formatRupiah } from "@/lib/format";
import styles from "@/app/bandingkan-kelas/comparison.module.css";

type Workshop = (typeof workshops)[number];
type Metric = { label: string; value: (workshop: Workshop) => string };

const metrics: Metric[] = [
  { label: "Bidang latihan", value: (course) => course.medium },
  { label: "Hasil kelas", value: (course) => course.result },
  { label: "Durasi per sesi", value: (course) => course.duration },
  { label: "Biaya per peserta", value: (course) => formatRupiah(course.price) },
  {
    label: "Pilihan hari",
    value: (course) =>
      Array.from(new Set(course.sessions.map((session) => session.day))).join(
        ", ",
      ) || "Tanyakan ke pengajar",
  },
];

export function CourseComparison() {
  const [firstId, setFirst] = useState<string>(workshops[0]?.id ?? "");
  const [secondId, setSecond] = useState<string>(workshops[1]?.id ?? "");
  const first = workshops.find((course) => course.id === firstId);
  const second = workshops.find((course) => course.id === secondId);

  if (!first || !second) {
    return (
      <p>
        Perbandingan tersedia saat ada dua kelas.{" "}
        <Link href="/kelas">Lihat daftar kelas</Link>
      </p>
    );
  }

  const selected = [first, second];
  function changeCourse(column: number, nextId: string) {
    if (column === 0) {
      if (nextId === secondId) setSecond(firstId);
      setFirst(nextId);
    } else {
      if (nextId === firstId) setFirst(secondId);
      setSecond(nextId);
    }
  }

  return (
    <section aria-label="Lembar perbandingan">
      <div className={styles.selectors}>
        {selected.map((course, column) => (
          <label key={column}>
            <span>{column === 0 ? "Kelas pertama" : "Kelas pembanding"}</span>
            <select
              value={course.id}
              onChange={(event) => changeCourse(column, event.target.value)}
            >
              {workshops.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div
        key={firstId + "/" + secondId}
        className={styles.results}
        aria-live="polite"
      >
        <section className="comparison-proofs">
          <h2>Karya dari kedua kelas</h2>
          <div>
            {selected.map((c) => (
              <figure key={c.id} data-motion="pull-proof">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  width={540}
                  height={365}
                  sizes="(max-width:650px) 45vw,36vw"
                />
                <figcaption>
                  <strong>{c.result}</strong>
                  <span>{c.title}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="comparison-sheet">
          <h2>Rincian berdampingan</h2>
          <table>
            <caption className={styles.caption}>Rincian kedua kelas</caption>
            <thead>
              <tr>
                <th scope="col">Rincian</th>
                {selected.map((course) => (
                  <th key={course.id} scope="col">
                    {course.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric) => (
                <tr key={metric.label}>
                  <th scope="row">{metric.label}</th>
                  {selected.map((course) => (
                    <td key={course.id}>{metric.value(course)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="comparison-notes">
          <h2>Di meja praktik</h2>
          <div>
            {selected.map((c) => (
              <article key={c.id}>
                <h3>{c.title}</h3>
                <p>{studies[c.id]?.fit ?? c.description}</p>
                {lessonNotes[c.id] && (
                  <p>
                    <strong>Alat utama</strong>
                    <br />
                    {lessonNotes[c.id].tools.join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
        <div className={styles.actions}>
          {selected.map((course) => (
            <Link key={course.id} href={"/kelas/" + course.id}>
              Lihat kelas {course.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
