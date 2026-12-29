"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CartLink } from "./Cart";
import { Icon } from "./Icons";
import { Mark, Wordmark } from "./Mark";

type Item = { href: string; label: string; note: string; tag?: string };

const SHOP: Item[] = [
  { href: "/courses", label: "Courses", note: "Hands-on, interactive training", tag: "Soon" },
  { href: "/shop/ebooks", label: "Ebooks", note: "Playbooks and guides, instant PDF" },
  { href: "/merch", label: "Merch", note: "Desk mats, mugs, stickers, shirts" },
];

const isShop = (p: string) => p.startsWith("/shop") || p.startsWith("/merch") || p.startsWith("/courses") || p.startsWith("/cart");

export function Header({ merch = false }: { merch?: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const items = merch ? SHOP : SHOP.filter((i) => i.href !== "/merch");

  useEffect(() => {
    setDrop(false);
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!drop) return;
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setDrop(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrop(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [drop]);

  const cur = (href: string) => (path.startsWith(href) ? ("page" as const) : undefined);

  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="DarkWire Media home">
          <Mark size={30} />
          <span>
            <Wordmark />
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/news" aria-current={cur("/news")}>News</Link>
          <Link href="/guides" aria-current={cur("/guides")}>Guides</Link>
          <div className={`navdrop${drop ? " open" : ""}`} ref={box} onMouseLeave={() => setDrop(false)}>
            <Link href="/shop" aria-current={isShop(path) ? "page" : undefined} onMouseEnter={() => setDrop(true)}>
              Shop
            </Link>
            <button type="button" className="navcaret" aria-label="Shop menu" aria-expanded={drop} aria-controls="shop-menu" onClick={() => setDrop(!drop)} onMouseEnter={() => setDrop(true)}>
              <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
            <div className="navmenu" id="shop-menu" hidden={!drop}>
              {items.map((i) => (
                <Link key={i.href} href={i.href} aria-current={cur(i.href)}>
                  <b>
                    {i.label}
                    {i.tag && <em>{i.tag}</em>}
                  </b>
                  <span>{i.note}</span>
                </Link>
              ))}
              <Link href="/shop" className="navall">See the whole shop →</Link>
            </div>
          </div>
          <Link href="/about" aria-current={cur("/about")}>How we verify</Link>
        </nav>
        <Link href="/newsletter" className="btn">
          Get the wire
        </Link>
        {merch && <CartLink />}
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name="menu" />
        </button>
      </div>
      <nav className="mobile-nav" hidden={!open} aria-label="Mobile">
        <Link href="/news">News</Link>
        <Link href="/guides">Guides</Link>
        <Link href="/shop">Shop</Link>
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="sub">
            {i.label}
            {i.tag && <em>{i.tag}</em>}
          </Link>
        ))}
        <Link href="/about">How we verify</Link>
        <Link href="/newsletter">Get the wire</Link>
      </nav>
    </header>
  );
}
