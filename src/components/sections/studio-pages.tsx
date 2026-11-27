import Image from "next/image";
import Link from "next/link";
import { school } from "@/config/school";
import business from "@/config/business.json";
import { instructor, workshops } from "@/content/workshops";
import { sections } from "@/content/navigation";
import { guides, guidePath } from "@/content/guides";
import { lessonNotes } from "@/content/lessons";
import { studioBook, studies } from "@/content/fieldbook";
import { ClassList } from "./class-list";
import { InkStudy } from "@/features/ink-study";
import { Preparation } from "@/features/preparation";
import { StudioQuestion } from "@/features/studio-question";
import { DayAgenda } from "@/features/day-agenda";
import {
  Fold,
  Notes,
  Steps,
  CrossLinks,
  Outcomes,
  FitList,
  ToolList,
  Proof,
  GalleryFocus,
  GuideShelf,
  Arrival,
  TermIndex,
  MeetingCard,
} from "./fieldbook";
export function PageNav() {
  return (
    <nav className="crumb" aria-label="Jejak halaman">
      <Link href="/">Beranda</Link>
      <span aria-hidden="true"> / </span>
    </nav>
  );
}
export function StudioPhoto() {
  const img = school.studioImage;
  return (
    <figure className="editor-photo" data-motion="pull-proof">
      <Image
        src={img.src}
        alt={img.alt}
        width={750}
        height={1000}
        sizes="(max-width:700px) 92vw,42vw"
      />
      <figcaption>{img.caption}</figcaption>
    </figure>
  );
}
export function GuideList() {
  return (
    <div className="guide-list">
      {guides.map((g) => (
        <Link key={g.slug} href={"/panduan/" + g.slug}>
          <div>
            <h3>{g.title}</h3>
            <p>{g.intro}</p>
          </div>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}
function Catalogue() {
  return (
    <>
      <nav aria-label="Pilihan program" className="toolbar">
        <Link href="/bandingkan-kelas">Bandingkan dua kelas</Link>
        <Link href="/jadwal">Lihat jadwal</Link>
      </nav>
      <Fold title="Kelas yang tersedia" id="program">
        <ClassList />
      </Fold>
      <Fold title="Pilih dari cara kerjanya" tone="book-split">
        <FitList />
      </Fold>
      <Fold
        title="Peralatan di meja"
        motion="register"
        intro="Cek alat utama tiap program sebelum memilih bahan yang ingin dicoba."
      >
        <ToolList />
      </Fold>
      <Fold title="Sebelum mendaftar" motion="press-rule" tone="book-split">
        <CrossLinks
          items={[
            [
              guidePath("memilih-kelas"),
              "Menentukan kelas pertama",
              "Cocokkan hasil, proses, dan waktu yang kamu punya.",
            ],
            [
              "/galeri",
              "Periksa hasil jadi",
              "Amati tekstur dan perbedaan bentuk pada contoh karya.",
            ],
          ]}
        />
      </Fold>
    </>
  );
}
function Timetable() {
  return (
    <>
      <Fold
        title="Sesi per hari"
        intro={
          "Waktu setempat menggunakan " +
          school.timezone +
          ". " +
          (business.isDemo ? "Jadwal mingguan ini contoh. " : "") +
          "Pilih sesi untuk menanyakan tanggal terdekat."
        }
      >
        <DayAgenda />
      </Fold>
      <Fold
        title="Berapa lama di studio?"
        motion="press-rule"
        tone="book-split"
      >
        <div className="lengths">
          {workshops.map((c) => (
            <div key={c.id}>
              <strong>{c.duration}</strong>
              <Link href={"/kelas/" + c.id}>{c.title}</Link>
            </div>
          ))}
        </div>
      </Fold>
      <Fold title="Dari pilihan ke konfirmasi" motion="register">
        <Steps items={studioBook.confirmations} />
      </Fold>
      <Fold title="Jadwal lain atau rombongan" tone="book-split">
        <div>
          <p>
            Siapkan dua pilihan hari dan jumlah orang. Pengajar perlu
            mencocokkan waktu serta ruang yang tersedia sebelum menetapkan sesi.
          </p>
          <Link className="low-link" href="/kontak">
            Tanyakan ke studio
          </Link>
        </div>
      </Fold>
    </>
  );
}
function Mentor() {
  return (
    <>
      <section className="mentor-spread">
        <div>
          <p className="eyebrow">{instructor.role}</p>
          <h2>{instructor.name}</h2>
          <p>{instructor.bio}</p>
          <Link href="/jadwal" className="low-link">
            Temukan sesi
          </Link>
        </div>
        <StudioPhoto />
      </section>
      <Fold title="Cara belajar" motion="register">
        <ol className="method-lines">
          {school.teachingApproach.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </Fold>
      <Fold
        title="Pertanyaan di meja praktik"
        intro="Gunakan pertanyaan ini untuk membicarakan hasil uji pertama bersama pengajar."
      >
        <Notes
          items={workshops
            .filter((c) => studies[c.id])
            .map((c) => [c.title, studies[c.id].critique[0]])}
        />
      </Fold>
      <Fold title="Sebelum bertemu pengajar" tone="book-split">
        <div>
          <p>{instructor.preparation}</p>
          <Link href="/persiapan" className="low-link">
            Buka daftar persiapan
          </Link>
        </div>
      </Fold>
      <Fold title="Latihan yang didampingi" motion="press-rule">
        <Outcomes />
      </Fold>
    </>
  );
}
function Studio() {
  return (
    <>
      <section className="room-spread">
        <StudioPhoto />
        <div>
          <h2>{school.studioHeading}</h2>
          {school.studioStory.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>
      <Fold title="Satu putaran di ruang kerja" motion="press-rule">
        <Steps items={studioBook.stations} />
      </Fold>
      <Fold title="Bahan di tiap meja" motion="register" tone="book-split">
        <ToolList />
      </Fold>
      <Fold title="Kunjungan ke studio">
        <div className="visit-spread">
          <div>
            <p className="location-type">{business.address}</p>
            <p>
              Alamat lengkap dan petunjuk masuk dapat diminta saat mengonfirmasi
              sesi. Sampaikan kebutuhan akses agar pengajar dapat menjelaskan
              keadaan ruang.
            </p>
            <Link className="action" href="/kontak">
              Tanyakan kunjungan
            </Link>
          </div>
          <MeetingCard />
        </div>
      </Fold>
    </>
  );
}
function Gallery() {
  return (
    <>
      <GalleryFocus />
      <Fold title="Koleksi hasil latihan">
        {school.prints.length === 0 ? (
          <p>Contoh karya sedang disiapkan.</p>
        ) : (
          <div className="folio archive-folio">
            {school.prints.map((w) => (
              <figure key={w.title} data-motion="pull-proof">
                <Image
                  src={w.image}
                  alt={w.alt}
                  width={720}
                  height={500}
                  sizes="(max-width:600px) 92vw,45vw"
                />
                <figcaption>
                  <h3>{w.title}</h3>
                  <span>{w.technique}</span>
                  <p>{w.note}</p>
                  <Link className="low-link" href={"/kelas/" + w.courseId}>
                    Lihat kelas terkait
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Fold>
      {school.showInkStudy && (
        <Fold
          title="Percobaan dua warna"
          tone="book-split"
          intro="Nyalakan atau matikan setiap lapisan untuk melihat bagaimana dua tinta saling menimpa."
        >
          <InkStudy />
        </Fold>
      )}
      <Fold title="Bahasa di balik karya" motion="press-rule">
        <TermIndex />
      </Fold>
      <Fold title="Dari pengamatan ke sketsa" tone="book-split">
        <div>
          <p>
            Pilih satu karya dari koleksi. Amati batas bidang dan ulangi satu
            bentuk yang kamu lihat dengan pensil. Bawa hasil percobaan saat
            membahas ide bersama pengajar.
          </p>
          <Link className="low-link" href={guidePath("menyiapkan-sketsa")}>
            Baca panduan sketsa
          </Link>
        </div>
      </Fold>
    </>
  );
}
function Reading() {
  const first = guides[0];
  return (
    <>
      {first && (
        <section className="reading-lead">
          <div>
            <p className="eyebrow">Bacaan awal</p>
            <h2>{first.title}.</h2>
            <p>{first.intro}</p>
            <Link className="action" href={"/panduan/" + first.slug}>
              Buka panduan
            </Link>
          </div>
          <Proof />
        </section>
      )}
      <Fold title="Bacaan menurut tahap" motion="press-rule">
        <GuideShelf />
      </Fold>
      <Fold
        title="Istilah yang sering muncul"
        motion="register"
        tone="book-split"
      >
        <TermIndex />
      </Fold>
      <Fold title="Gunakan catatanmu">
        <CrossLinks
          items={[
            [
              "/bandingkan-kelas",
              "Bandingkan program",
              "Gunakan hasil, durasi, dan hari sebagai dasar pilihanmu.",
            ],
            [
              "/persiapan",
              "Tandai bawaan",
              "Periksa persiapan pribadi sebelum meninggalkan rumah.",
            ],
            [
              "/kontak",
              "Tanyakan hal khusus",
              "Bawa pertanyaan tentang bahan, akses, atau kunjungan ke pengajar.",
            ],
          ]}
        />
      </Fold>
    </>
  );
}
function Prep() {
  return (
    <>
      <section className="prep-spread">
        <div>
          <h2>Daftar bawaan.</h2>
          <p>{instructor.preparation}</p>
        </div>
        <Preparation />
      </section>
      <Fold title="Milik studio atau bawaan sendiri?" tone="book-split">
        <Notes items={studioBook.supplies} />
      </Fold>
      <Fold title="Periksa persiapan programmu" motion="register">
        <div className="fit-list">
          {workshops.map((c) => (
            <div key={c.id}>
              <div>
                <h3>{c.title}</h3>
                <p>{lessonNotes[c.id]?.bring ?? c.description}</p>
              </div>
              <Link href={"/kelas/" + c.id} className="low-link">
                Lihat kelas
              </Link>
            </div>
          ))}
        </div>
      </Fold>
      <Fold title="Hari kunjungan" motion="press-rule">
        <Arrival />
      </Fold>
      <Fold title="Selepas sesi" tone="book-split">
        <div>
          <p>
            Periksa kondisi hasil latihan sebelum memasukkannya ke map. Catat
            satu hal yang ingin diulang agar percobaan hari ini mudah diingat.
          </p>
          <Link className="low-link" href={guidePath("merawat-hasil-latihan")}>
            Membawa pulang cetakan
          </Link>
        </div>
      </Fold>
    </>
  );
}
function Questions() {
  return (
    <>
      <Fold title="Tentang kelas dan peserta">
        <div className="faq">
          {school.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Fold>
      <Fold
        title="Di mana melihat biaya?"
        motion="press-rule"
        tone="book-split"
      >
        <div>
          <p>
            Tarif ditampilkan per peserta di halaman kelas. Pembanding
            menempatkan harga, durasi, dan hasil latihan dua pilihan dalam satu
            lembar.
          </p>
          <Link className="low-link" href="/bandingkan-kelas">
            Lihat rincian berdampingan
          </Link>
        </div>
      </Fold>
      <Fold title="Datang dengan kebutuhan khusus" motion="register">
        <Notes
          items={studioBook.contactTopics
            .slice(0, 2)
            .map(([title, question]) => [title, question])}
        />
        <Link className="low-link" href="/kontak">
          Ajukan pertanyaan ini
        </Link>
      </Fold>
      <Fold title="Sebelum memastikan sesi" tone="book-split">
        <CrossLinks
          items={[
            [
              "/jadwal",
              "Pilihan hari dan jam",
              "Pilih sesi yang cocok dan siapkan pertanyaan kepada pengajar.",
            ],
            [
              "/persiapan",
              "Bawaan dan akses",
              "Periksa bahan pribadi, petunjuk masuk, dan apa yang disiapkan studio.",
            ],
          ]}
        />
      </Fold>
    </>
  );
}
function Contact() {
  return (
    <>
      <section className="contact-spread">
        <div>
          <p className="eyebrow">{business.name}</p>
          <h2>Tulis ke studio.</h2>
          <p>
            Pertanyaan bisa disunting sebelum kamu menyalin atau membagikannya.
            Untuk jadwal tertentu, sertakan hari dan nama kelas.
          </p>
        </div>
        <StudioQuestion />
      </section>
      <Fold title="Sudah memilih sesi?" tone="book-split">
        <div>
          <p>
            Pertanyaan di halaman jadwal otomatis menyertakan nama kelas, hari,
            jam, dan zona waktu. Pilih sesi yang sama jika ingin datang bersama
            teman.
          </p>
          <Link className="action" href="/jadwal">
            Buka jadwal kelas
          </Link>
        </div>
      </Fold>
      <Fold title="Informasi kunjungan" motion="register">
        <div className="visit-spread">
          <div>
            <p className="location-type">{business.address}</p>
            <p>
              Alamat lengkap dan petunjuk masuk dapat diminta setelah menentukan
              sesi. Sebutkan kebutuhan akses apabila kamu memerlukan penjelasan
              tentang ruang praktik.
            </p>
          </div>
          <MeetingCard />
        </div>
      </Fold>
      <Fold title="Apa yang terjadi setelah bertanya?" motion="press-rule">
        <Steps
          items={[
            [
              "Periksa draf",
              "Baca kembali nama program, hari, serta kebutuhan yang ingin disampaikan.",
            ],
            [
              "Kirim lewat kontak studio",
              "Setelah pemilik memasang nomor, tombol WhatsApp membuka pesan yang bisa kamu kirim sendiri.",
            ],
            [
              "Tunggu konfirmasi",
              "Simpan balasan pengajar yang menyebut tanggal dan tempat sebelum berangkat ke kelas.",
            ],
          ]}
        />
      </Fold>
    </>
  );
}
const pages: Record<string, () => React.ReactNode> = {
  kelas: Catalogue,
  jadwal: Timetable,
  pengajar: Mentor,
  studio: Studio,
  galeri: Gallery,
  panduan: Reading,
  persiapan: Prep,
  pertanyaan: Questions,
  kontak: Contact,
};
export function StudioPage({ slug }: { slug: string }) {
  const page = sections.find((s) => s.slug === slug)!;
  const Body = pages[slug];
  return (
    <main id="utama" className={"frame inner-page fieldbook page-" + slug}>
      <PageNav />
      <header className="book-mast">
        <h1>{page.title}.</h1>
        <p>{page.intro}</p>
      </header>
      <Body />
    </main>
  );
}
