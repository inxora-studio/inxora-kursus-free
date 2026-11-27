"use client";
import { useId, useRef, useState } from "react";
import { getWhatsAppUrl } from "@/lib/contact";
import business from "@/config/business.json";

export function SessionInquiry({
  course,
  session,
}: {
  course: string;
  session: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const heading = useId();
  const draft = `Halo ${business.name}, saya ingin ikut kelas ${course} pada sesi ${session}. Kapan tanggal terdekat dan apakah masih ada tempat?`;
  const [status, setStatus] = useState("");
  const link = getWhatsAppUrl(business.whatsapp, draft);
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Pesan disalin.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("Teks sudah dipilih. Gunakan menu salin perangkatmu.");
    }
  }
  return (
    <>
      <button
        type="button"
        aria-label={`Tanyakan sesi ${course}, ${session}`}
        className="session-button"
        onClick={() => {
          setStatus("");
          dialog.current?.showModal();
        }}
      >
        Tanya sesi <span aria-hidden="true">↗</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={heading}
        className="inquiry"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const r = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < r.left ||
              event.clientX > r.right ||
              event.clientY < r.top ||
              event.clientY > r.bottom
            )
              event.currentTarget.close();
          }
        }}
      >
        <div className="dialog-top">
          <span className="section-label">Pertanyaan kelas</span>
          <button
            type="button"
            className="close"
            aria-label="Tutup pertanyaan"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <h2 id={heading}>{course}</h2>
        <p>{session}</p>
        <label htmlFor={heading + "-draft"}>Draf untuk studio</label>
        <textarea
          ref={field}
          id={heading + "-draft"}
          value={draft}
          readOnly
          rows={4}
        />
        <p className="note">
          {link
            ? "Studio akan mengonfirmasi tanggal serta tempat setelah menerima pesanmu."
            : "Kontak studio belum diisi. Kamu bisa menyalin draf ini. Pesan belum dikirim."}
        </p>
        {link && (
          <a className="action" href={link} target="_blank" rel="noreferrer">
            Lanjut ke WhatsApp <span aria-hidden="true">↗</span>
          </a>
        )}
        <button
          type="button"
          className={link ? "session-button" : "action"}
          onClick={copy}
        >
          Salin pertanyaan
        </button>
        <div role="status" className="copy-status">
          {status}
        </div>
      </dialog>
    </>
  );
}
