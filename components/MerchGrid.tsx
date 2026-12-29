"use client";
import Link from "next/link";
import { useState } from "react";
import { coverOf, LINES, MERCH, photosOf, TYPES, usd, type Merch, type MerchType } from "@/lib/merch";

export function MerchCard({ p }: { p: Merch }) {
  return (
    <Link href={`/merch/${p.slug}`} className="mcard" data-line={p.line}>
      <span className={`mimg${photosOf(p).length ? " photo" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={coverOf(p)} alt={`DarkWire ${p.name}`} width={photosOf(p).length ? 1400 : p.w} height={photosOf(p).length ? 1400 : p.h} loading="lazy" />
      </span>
      <span className="mrow">
        <b>{p.name}</b>
        <span className="mprice">{p.type === "tee" ? "From " : ""}{usd(TYPES[p.type].price)}</span>
      </span>
    </Link>
  );
}

export function MerchGrid() {
  const [type, setType] = useState<MerchType | "all">("all");
  const opts: [MerchType | "all", string][] = [["all", "Everything"], ...(Object.keys(TYPES) as MerchType[]).map((t) => [t, TYPES[t].label] as [MerchType, string])];
  return (
    <>
      <div className="chips" role="group" aria-label="Show">
        {opts.map(([k, label]) => (
          <button key={k} type="button" className={`chip${type === k ? " on" : ""}`} aria-pressed={type === k} onClick={() => setType(k)}>
            {label}
          </button>
        ))}
      </div>
      {LINES.map(({ line, title, text }) => {
        const list = MERCH.filter((p) => p.line === line && (type === "all" || p.type === type));
        if (!list.length) return null;
        return (
          <section key={line} className="mline" data-line={line} aria-label={title}>
            <h2 className="h2">{title}</h2>
            <p>{text}</p>
            <div className="mgrid">{list.map((p) => <MerchCard key={p.slug} p={p} />)}</div>
          </section>
        );
      })}
    </>
  );
}
