import Link from "next/link";
import business from "@/config/business.json";
import { sections } from "@/content/navigation";
export function Footer() {
  return (
    <footer className="site-foot">
      <div className="frame foot-inner">
        <div>
          <Link className="logo" href="/">
            {business.name}
          </Link>
          <p>{business.address}</p>
          {business.isDemo && (
            <p className="demo">Contoh studio, karya, kelas dan tarif.</p>
          )}
        </div>
        <nav aria-label="Semua halaman">
          {sections.map((s) => (
            <Link href={"/" + s.slug} key={s.slug}>
              {s.title}
            </Link>
          ))}
          <Link href="/bandingkan-kelas">Bandingkan kelas</Link>
        </nav>
      </div>
    </footer>
  );
}
