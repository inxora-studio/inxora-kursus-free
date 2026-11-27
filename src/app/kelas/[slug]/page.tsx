import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { studies } from "@/content/fieldbook";
import { Fold, Proof } from "@/components/sections/fieldbook";
import { school } from "@/config/school";
import { workshops } from "@/content/workshops";
import { lessonNotes } from "@/content/lessons";
import { SessionInquiry } from "@/features/session-inquiry";
import { formatRupiah } from "@/lib/format";
import styles from "./lesson.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return workshops.map((course) => ({ slug: course.id }));
}
function getCourse(slug: string) {
  return workshops.find((course) => course.id === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).slug);
  return { title: course.title, description: course.description };
}
export default async function ClassPage({ params }: Props) {
  const course = getCourse((await params).slug);
  const notes = lessonNotes[course.id];
  const study = studies[course.id];
  return (
    <main id="utama" className={styles.lesson}>
      <nav aria-label="Jejak halaman" className={styles.trail}>
        <Link href="/">Beranda</Link>
        <span aria-hidden="true">/</span>
        <Link href="/kelas">Kelas</Link>
      </nav>
      <header className={styles.head}>
        <figure>
          <Image
            src={course.image}
            alt={course.imageAlt}
            width={480}
            height={340}
            sizes="(max-width: 700px) 94vw, 45vw"
          />
        </figure>
        <div>
          <p>{course.medium}</p>
          <h1>{course.title}</h1>
          <p className={styles.lead}>{course.description}</p>
          <a href="#sesi" className={styles.link}>
            Pilih sesi
          </a>
        </div>
      </header>
      <dl className={styles.facts}>
        <div>
          <dt>Durasi</dt>
          <dd>{course.duration}</dd>
        </div>
        <div>
          <dt>Biaya per peserta</dt>
          <dd>{formatRupiah(course.price)}</dd>
        </div>
        <div>
          <dt>Hasil latihan</dt>
          <dd>{course.result}</dd>
        </div>
      </dl>
      {study && (
        <section className="detail-intro">
          <div>
            <p className="eyebrow">Untuk siapa</p>
            <h2>Cocokkah untukmu?</h2>
          </div>
          <p>{study.fit}</p>
        </section>
      )}
      {notes && (
        <div className={styles.notes}>
          <section>
            <h2>Yang kamu kerjakan</h2>
            <ol>
              {notes.outline.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.activity}</p>
                </li>
              ))}
            </ol>
          </section>
          <aside>
            <h2>Di meja kelas</h2>
            <ul>
              {notes.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <p>{notes.bring}</p>
          </aside>
        </div>
      )}
      {study && (
        <>
          <section className="proof-feature detail-proof">
            <Proof courseId={course.id} />
            <div>
              <h2>Membaca contoh karya</h2>
              <p>{study.closeLook}</p>
              <Link className="low-link" href="/galeri">
                Lihat galeri karya
              </Link>
            </div>
          </section>
          <Fold motion="register" title={study.experiment[0]} tone="book-split">
            <div className="task-slip">
              <span className="eyebrow">Percobaan sebelum kelas</span>
              <p>{study.experiment[1]}</p>
            </div>
          </Fold>
          <Fold motion="press-rule" title="Catatan setelah latihan">
            <dl className="notes-ledger">
              <div>
                <dt>{study.critique[0]}</dt>
                <dd>{study.critique[1]}</dd>
              </div>
              <div>
                <dt>Menyimpan hasil</dt>
                <dd>{study.takeHome}</dd>
              </div>
            </dl>
          </Fold>
        </>
      )}
      <section className={styles.sessions} id="sesi">
        <h2>Sesi {course.title}</h2>
        {course.sessions.length ? (
          course.sessions.map((session) => (
            <div className={styles.session} key={session.day + session.time}>
              <strong>{session.day}</strong>
              <span>
                {session.time} {school.timezone}
              </span>
              <SessionInquiry
                course={course.title}
                session={
                  session.day + ", " + session.time + " " + school.timezone
                }
              />
            </div>
          ))
        ) : (
          <p>Sesi berikutnya sedang disiapkan.</p>
        )}
        <Link href="/bandingkan-kelas" className={styles.link}>
          Bandingkan dengan kelas lain
        </Link>
      </section>
    </main>
  );
}
