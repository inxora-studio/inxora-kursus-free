import Link from "next/link";
import { school } from "@/config/school";
import business from "@/config/business.json";
import { instructor } from "@/content/workshops";
import { OutcomeStrip, Steps, Fold } from "@/components/sections/fieldbook";
import { studioBook } from "@/content/fieldbook";
import { InkStudy } from "@/features/ink-study";
import { PrintShelf } from "@/features/print-shelf";
import { ClassList, Schedule } from "@/components/sections/class-list";
import { StudioPhoto, GuideList } from "@/components/sections/studio-pages";
export default function Home() {
  return (
    <main id="utama">
      <section className="atelier">
        <div className="frame hero-stage">
          <div className="hero-type">
            <p className="eyebrow">
              <span className="ink-chip" /> {school.discipline} ·{" "}
              {business.address}
            </p>
            <h1>
              {school.headline.map((line, i) => (
                <span key={line} className={i === 1 ? "colored" : ""}>
                  {i > 0 && " "}
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-intro">{school.introduction}</p>
            <div className="hero-actions">
              <Link className="action" href="#kelas">
                Pilih kelas
              </Link>
              <Link className="low-link" href="/jadwal">
                Lihat jadwal
              </Link>
            </div>
          </div>
          <PrintShelf />
        </div>
      </section>
      <OutcomeStrip />
      <section className="frame band" id="kelas">
        <div className="section-row">
          <h2>Program kelas.</h2>
          <Link className="low-link" href="/bandingkan-kelas">
            Bandingkan kelas
          </Link>
        </div>
        <ClassList />
      </section>
      <section className="frame workstations">
        <Fold title="Dari ide ke lembar jadi." motion="register">
          <Steps items={studioBook.stations} />
          <Link className="low-link" href="/studio">
            Lihat ruang kerja
          </Link>
        </Fold>
      </section>
      <section className="agenda band" id="jadwal">
        <div className="frame split">
          <div>
            <p className="eyebrow">{school.timezone}</p>
            <h2>Agenda studio.</h2>
            <p>
              {business.isDemo
                ? "Sesi mingguan contoh. Tanyakan tanggal terdekat dan ketersediaan kepada studio."
                : "Tanyakan tanggal terdekat dan ketersediaan kepada studio."}
            </p>
            <Link className="low-link" href="/jadwal">
              Seluruh jadwal
            </Link>
          </div>
          <Schedule />
        </div>
      </section>
      <section className="frame split band studio-note" id="pengajar">
        <StudioPhoto />
        <div>
          <p className="eyebrow">{instructor.role}</p>
          <h2>{instructor.name}.</h2>
          <p>{instructor.bio}</p>
          <Link className="low-link" href="/pengajar">
            Kenali pengajar
          </Link>
        </div>
      </section>
      {school.showInkStudy && (
        <section className="home-lab">
          <div className="frame home-lab-grid">
            <div>
              <p className="eyebrow">Percobaan cetak saring</p>
              <h2>Apa yang terjadi saat dua tinta bertemu?</h2>
              <p>
                Angkat satu lapisan, lalu letakkan kembali. Lihat perubahan
                warna di bidang yang sama.
              </p>
              <Link href="/galeri" className="low-link">
                Jelajahi teknik di galeri
              </Link>
            </div>
            <InkStudy />
          </div>
        </section>
      )}
      <section className="guide-band band" data-motion="press-rule">
        <div className="frame split">
          <div>
            <h2>Panduan peserta.</h2>
            <Link className="low-link" href="/persiapan">
              Checklist sebelum kelas
            </Link>
          </div>
          <GuideList />
        </div>
      </section>
    </main>
  );
}
