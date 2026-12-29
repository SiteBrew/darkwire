"use client";
import { useSyncExternalStore } from "react";
import { cleanCart, type CartItem } from "./merch";

const KEY = "dw-cart";
const EMPTY: CartItem[] = [];
let items: CartItem[] | null = null;
const subs = new Set<() => void>();
const read = () => { if (items) return items; try { items = cleanCart(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { items = []; } return items; };
const tell = () => subs.forEach((f) => f());

export function setCart(next: CartItem[]) {
  items = cleanCart(next);
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  tell();
}
export const addToCart = (i: CartItem) => setCart([...read(), i]);

const sub = (f: () => void) => {
  const other = (e: StorageEvent) => { if (e.key === KEY) { items = null; f(); } };
  subs.add(f);
  window.addEventListener("storage", other);
  return () => { subs.delete(f); window.removeEventListener("storage", other); };
};
export const useCart = () => useSyncExternalStore(sub, read, () => EMPTY);
