"use client";
import { useState, useRef } from "react";
import { studioBook } from "@/content/fieldbook";
import business from "@/config/business.json";
import { getWhatsAppUrl } from "@/lib/contact";
export function StudioQuestion() {
  const [message, setMessage] = useState("");
  const [draft, prepare] = useState("");
  const [status, setStatus] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const link = getWhatsAppUrl(business.whatsapp, draft);
  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (message.trim()) {
          prepare("Halo " + business.name + ", " + message.trim());
          setStatus("Draf siap.");
        }
      }}
    >
      <fieldset className="topic-selection">
        <legend>Mulai dari topik</legend>
        <div>
          {studioBook.contactTopics.map(([label, suggestion]) => (
            <button
              key={label}
              type="button"
              disabled={Boolean(message.trim())}
              onClick={() => {
                setMessage(suggestion);
                prepare("");
                setStatus("");
                input.current?.focus();
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        Pertanyaan untuk studio
        <textarea
          ref={input}
          required
          maxLength={500}
          rows={4}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            prepare("");
            setStatus("");
          }}
        />
      </label>
      <button className="action" disabled={!message.trim()}>
        Siapkan pertanyaan
      </button>
      {draft && (
        <div className="draft-box">
          <label>
            Draf pertanyaan
            <textarea rows={3} ref={field} readOnly value={draft} />
          </label>
          {link ? (
            <a href={link} className="action">
              Buka WhatsApp studio
            </a>
          ) : (
            <p>Nomor studio belum diisi. Kamu dapat menyalin pertanyaan ini.</p>
          )}
          <button
            type="button"
            className="low-link"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft);
                setStatus("Pertanyaan disalin.");
              } catch {
                field.current?.focus();
                field.current?.select();
                setStatus("Teks dipilih. Gunakan perintah salin perangkatmu.");
              }
            }}
          >
            Salin pertanyaan
          </button>
        </div>
      )}
      <span role="status">{status}</span>
    </form>
  );
}
