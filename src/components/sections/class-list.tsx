import Image from "next/image";
import Link from "next/link";
import { workshops } from "@/content/workshops";
import { school } from "@/config/school";
import { formatRupiah } from "@/lib/format";
import { SessionInquiry } from "@/features/session-inquiry";
export function ClassList() {
  if (!workshops.length)
    return (
      <p>
        Program berikutnya sedang disiapkan.{" "}
        <Link className="low-link" href="/kontak">
          Tanyakan kepada studio
        </Link>
      </p>
    );
  return (
    <div className="class-grid">
      {workshops.map((c) => (
        <article key={c.id}>
          <Link className="card-link" href={"/kelas/" + c.id}>
            <figure>
              <Image
                src={c.image}
                alt={""}
                width={480}
                height={340}
                sizes="(max-width:640px) 93vw, 32vw"
              />
            </figure>
            <div className="class-meta">
              <span>{c.medium}</span>
              <span>{c.duration}</span>
            </div>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <div className="card-bottom">
              <span>{formatRupiah(c.price)} / peserta</span>
              <span aria-hidden="true">↗</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
export function Schedule() {
  if (!workshops.length)
    return (
      <p>
        Sesi berikutnya sedang disiapkan.{" "}
        <Link className="low-link" href="/kontak">
          Tanyakan kepada studio
        </Link>
      </p>
    );
  return (
    <div className="sessions">
      {workshops.map((c) => (
        <section id={"sesi-" + c.id} key={c.id} className="schedule-set">
          <h3>
            <Link href={"/kelas/" + c.id}>{c.title}</Link>
          </h3>
          {c.sessions.length ? (
            c.sessions.map((s) => (
              <div key={s.day + s.time} className="schedule-line">
                <strong>{s.day}</strong>
                <span>
                  {s.time} {school.timezone}
                </span>
                <SessionInquiry
                  course={c.title}
                  session={s.day + ", " + s.time + " " + school.timezone}
                />
              </div>
            ))
          ) : (
            <p>Sesi berikutnya sedang disiapkan.</p>
          )}
        </section>
      ))}
    </div>
  );
}
