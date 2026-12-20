"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

/** Screenshot grid with a keyboard-navigable lightbox. */
export default function Gallery({ images, title }) {
  const [open, setOpen] = useState(-1);
  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback((d) => setOpen((i) => (i + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (open < 0) return;
    const key = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", key);
    window.__lenis?.stop();
    return () => { removeEventListener("keydown", key); window.__lenis?.start(); };
  }, [open, close, step]);

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button key={src} onClick={() => setOpen(i)} aria-label={`Open screenshot ${i + 1}`}>
            <Image src={src} alt={`${title} screen ${i + 1}`} width={800} height={520} sizes="(max-width: 700px) 100vw, 580px" />
          </button>
        ))}
      </div>
      {open >= 0 && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true" data-lenis-prevent>
          <Image
            src={images[open]} alt={`${title} screen ${open + 1}`} width={1800} height={1200} sizes="90vw"
            onClick={(e) => e.stopPropagation()}
          />
          {images.length > 1 && (<>
            <button className="lb-btn prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">‹</button>
            <button className="lb-btn next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">›</button>
          </>)}
          <button className="close" onClick={close} aria-label="Close">×</button>
          <div className="count">{open + 1} / {images.length}</div>
        </div>
      )}
    </>
  );
}
