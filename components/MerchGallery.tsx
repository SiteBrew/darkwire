"use client";
import { useState } from "react";

/** Product photos with thumbnails; the last picture is the design itself. */
export function MerchGallery({ images, alt, type, w, h }: { images: string[]; alt: string; type: string; w: number; h: number }) {
  const [i, setI] = useState(0);
  const isDesign = (k: number) => k === images.length - 1;
  return (
    <div className="mgal">
      <div className={`mart ${type}${isDesign(i) ? "" : " photo"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[i]} alt={isDesign(i) ? `${alt}, the design` : alt} width={isDesign(i) ? w : 1400} height={isDesign(i) ? h : 1400} fetchPriority={i === 0 ? "high" : undefined} />
      </div>
      {images.length > 1 && (
        <div className="mthumbs" role="group" aria-label="More pictures">
          {images.map((src, k) => (
            <button key={src} type="button" className={k === i ? "on" : ""} aria-label={isDesign(k) ? "The design" : `Photo ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" width={120} height={120} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
