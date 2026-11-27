"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import business from "@/config/business.json";
export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);
  const links = [
    ["/kelas", "Kelas"],
    ["/jadwal", "Jadwal"],
    ["/galeri", "Galeri"],
    ["/studio", "Studio"],
    ["/panduan", "Panduan"],
  ];
  return (
    <header className="site-head">
      <div className="frame head-row">
        <Link className="logo" href="/">
          <span className="paper-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          {business.name}
        </Link>
        <nav className="wide-menu" aria-label="Navigasi utama">
          {links.map(([href, title]) => (
            <Link
              aria-current={
                path === href || path === href + "/" ? "page" : undefined
              }
              href={href}
              key={href}
            >
              {title}
            </Link>
          ))}
        </nav>
        <Link href="/kontak" className="head-contact">
          Hubungi studio
        </Link>
        <details
          ref={menu}
          className="small-menu"
          onKeyDown={(e) => {
            if (e.key === "Escape" && menu.current) {
              menu.current.open = false;
              menu.current.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>
            Menu <span aria-hidden="true">+</span>
          </summary>
          <nav
            aria-label="Halaman studio"
            onClick={() => {
              if (menu.current) menu.current.open = false;
            }}
          >
            {links.map(([href, title]) => (
              <Link href={href} key={href}>
                {title}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
