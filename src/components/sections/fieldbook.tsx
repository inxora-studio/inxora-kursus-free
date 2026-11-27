import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { school } from "@/config/school";
import { workshops } from "@/content/workshops";
import { studies, studioBook, guideSheets } from "@/content/fieldbook";
import { guides } from "@/content/guides";
import { lessonNotes } from "@/content/lessons";

export function Fold({
  title,
  children,
  id,
  tone = "",
  motion,
  intro,
}: {
  title: string;
  children: ReactNode;
  id?: string;
  tone?: string;
  motion?: "register" | "press-rule";
  intro?: string;
}) {
  return (
    <section id={id} data-motion={motion} className={"book-fold " + tone}>
      <div className="fold-heading">
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  );
}
export function Notes({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <dl className="notes-ledger">
      {items.map(([title, note]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{note}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Steps({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <ol className="table-steps">
      {items.map(([label, body]) => (
        <li key={label}>
          <h3>{label}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}
export function CrossLinks({ items }: { items: [string, string, string][] }) {
  return (
    <div className="cross-links">
      {items.map(([href, title, text]) => (
        <Link key={href} href={href}>
          <div>
            <strong>{title}</strong>
            <p>{text}</p>
          </div>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}
export function SmallImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={600}
      height={400}
      sizes="(max-width:700px) 90vw,40vw"
    />
  );
}
export function Outcomes() {
  return (
    <div className="outcomes">
      {workshops.map((c) => (
        <Link key={c.id} href={"/kelas/" + c.id}>
          <div className="outcome-thumb">
            <SmallImage src={c.image} alt="" />
          </div>
          <div>
            <span>{c.title}</span>
            <strong>{c.result}</strong>
          </div>
          <i aria-hidden="true">↗</i>
        </Link>
      ))}
    </div>
  );
}
export function FitList() {
  return (
    <div className="fit-list">
      {workshops.map((c) => (
        <div key={c.id}>
          <div>
            <h3>{c.title}</h3>
            <p>{studies[c.id]?.fit ?? c.description}</p>
          </div>
          <Link className="low-link" href={"/kelas/" + c.id}>
            Baca silabus
          </Link>
        </div>
      ))}
    </div>
  );
}
export function ToolList() {
  return (
    <div className="tool-table">
      {workshops.map((c) => (
        <div key={c.id}>
          <h3>
            <Link href={"/kelas/" + c.id}>{c.title}</Link>
          </h3>
          <p>{lessonNotes[c.id]?.tools.join(" · ") ?? c.medium}</p>
        </div>
      ))}
    </div>
  );
}
export function Proof({
  courseId,
  caption,
}: {
  courseId?: string;
  caption?: string;
}) {
  const work =
    school.prints.find((w) => w.courseId === courseId) ?? school.prints[0];
  if (!work) return null;
  return (
    <figure className="book-proof" data-motion="pull-proof">
      <SmallImage src={work.image} alt={work.alt} />
      <figcaption>
        <strong>{work.title}</strong>
        <span>{caption ?? work.technique}</span>
      </figcaption>
    </figure>
  );
}
export function GalleryFocus() {
  const work = school.prints[0];
  if (!work) return null;
  return (
    <section className="proof-feature">
      <Proof courseId={work.courseId} />
      <div>
        <p className="eyebrow">{work.technique}</p>
        <h2>Melihat satu karya dari dekat.</h2>
        <p>{work.note}</p>
        <Link className="low-link" href={"/kelas/" + work.courseId}>
          Pelajari tekniknya
        </Link>
      </div>
    </section>
  );
}
export function GuideShelf() {
  return (
    <div className="reading-shelf">
      {guides.map((g) => {
        const sheet = guideSheets[g.slug];
        const c = workshops.find((w) => w.id === sheet?.courseId);
        return (
          <Link key={g.slug} href={"/panduan/" + g.slug}>
            {c && <SmallImage src={c.image} alt="" />}
            <div>
              <span>{sheet?.stage ?? "Panduan peserta"}</span>
              <h3>{g.title}</h3>
              <p>{g.intro}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function Arrival() {
  return <Steps items={studioBook.arrival} />;
}
export function OutcomeStrip() {
  return (
    <section className="home-proofband" data-motion="press-rule">
      <div className="frame home-sheet">
        <h2>Bawa pulang hasil tanganmu.</h2>
        <Outcomes />
      </div>
    </section>
  );
}
export function TermIndex() {
  return <Notes items={studioBook.glossary} />;
}
export function MeetingCard() {
  return (
    <div className="meeting-card">
      <span className="eyebrow">Catatan kunjungan</span>
      <h3>Yang perlu dikonfirmasi</h3>
      <dl>
        <div>
          <dt>Hari &amp; tanggal</dt>
          <dd>Sesuai balasan studio</dd>
        </div>
        <div>
          <dt>Jam</dt>
          <dd>Jam mulai dan selesai</dd>
        </div>
        <div>
          <dt>Peserta</dt>
          <dd>Nama atau jumlah orang</dd>
        </div>
        <div>
          <dt>Tempat</dt>
          <dd>Alamat dan titik masuk</dd>
        </div>
      </dl>
    </div>
  );
}
