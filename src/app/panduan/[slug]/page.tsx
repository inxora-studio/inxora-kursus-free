import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/content/guides";
import { guideSheets } from "@/content/fieldbook";
import { Fold, Proof } from "@/components/sections/fieldbook";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
async function get(params: Props["params"]) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await get(params);
  return { title: g.title, description: g.intro };
}
export default async function Page({ params }: Props) {
  const g = await get(params),
    sheet = guideSheets[g.slug];
  const others = guides.filter((other) => other.slug !== g.slug);
  return (
    <main className="frame inner-page fieldbook article-sheet" id="utama">
      <nav className="crumb" aria-label="Jejak halaman">
        <Link href="/">Beranda</Link> /{" "}
        <Link href="/panduan">Panduan peserta</Link>
      </nav>
      <header className="article-cover">
        <div>
          {sheet && <p className="eyebrow">{sheet.stage}</p>}
          <h1>{g.title}.</h1>
          <p>{g.intro}</p>
          {sheet && (
            <p className="supply-label">
              <strong>Siapkan</strong> {sheet.materials.join(" · ")}
            </p>
          )}
        </div>
        {sheet && <Proof courseId={sheet.courseId} />}
      </header>
      <div className="article-body">
        <nav aria-label="Bagian artikel" className="article-index">
          <h2>Isi panduan</h2>
          {g.sections.map(([h], i) => (
            <a key={h} href={"#bahasan-" + (i + 1)}>
              {h}
            </a>
          ))}
          {sheet && <a href="#latihan">Latihan mandiri</a>}
        </nav>
        <div className="article-sections">
          {g.sections.map(([h, t], i) => (
            <section key={h} id={"bahasan-" + (i + 1)}>
              <h2>{h}</h2>
              <p>{t}</p>
            </section>
          ))}
        </div>
      </div>
      {sheet && (
        <>
          <Fold
            motion="register"
            id="latihan"
            title={sheet.exercise[0]}
            tone="book-split"
          >
            <div className="task-slip">
              <span className="eyebrow">Latihan mandiri</span>
              <p>{sheet.exercise[1]}</p>
            </div>
          </Fold>
          <section className="pencil-entry">
            <h2>{sheet.sample[0]}</h2>
            <p>{sheet.sample[1]}</p>
          </section>
          <Fold motion="press-rule" title="Periksa hasilmu" tone="book-split">
            <ul className="tick-list">
              {sheet.check.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Fold>
        </>
      )}
      <Fold title="Lanjutkan dari sini">
        <Link href={g.href} className="action">
          {g.action}
        </Link>
        {others.length > 0 && (
          <nav className="next-articles" aria-label="Bacaan lainnya">
            {others.map((other) => (
              <Link key={other.slug} href={"/panduan/" + other.slug}>
                {other.title} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        )}
      </Fold>
    </main>
  );
}
