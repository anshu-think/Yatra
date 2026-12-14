"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { collections } from "@/content/catalogue";
import { Glass } from "@/components/glass/Glass";
import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "/ingredients", label: "Ingredients" },
  { href: "/burning-and-safety", label: "Burning and safety" },
  { href: "/story", label: "Our story" },
  { href: "/faq-contact", label: "FAQ and Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const load = () => {
      fetch("/api/cart")
        .then((response) => response.json())
        .then((body: { count?: number }) => setCount(body.count ?? 0))
        .catch(() => setCount(0));
    };
    load();
    window.addEventListener("yatra-cart", load);
    return () => window.removeEventListener("yatra-cart", load);
  }, []);

  return (
    <header className="site-header" data-glass-lock="css">
      <div className="container">
        <div className="header-bar">
          <Link href="/" className="brand-lockup">
            <Logo variant="horizontal" tone="on-cream" priority />
          </Link>
          <nav className="nav-desktop" aria-label="Primary">
            <Link href="/products">Products</Link>
            {collections.map((item) => (
              <Link key={item.slug} href={`/collections/${item.slug}`}>
                {item.name}
              </Link>
            ))}
            {LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <Glass shape="rounded">
              <Link href="/cart" className="icon-button btn-secondary">
                Cart <span aria-live="polite">{count}</span>
              </Link>
            </Glass>
            <Glass shape="pill" className="header-shop">
              <Link href="/products" className="btn btn-primary">
                Shop Yatra
              </Link>
            </Glass>
            <Glass shape="rounded">
              <button
                ref={menuRef}
                className="menu-button btn-secondary"
                type="button"
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => setOpen((value) => !value)}
              >
                Menu
              </button>
            </Glass>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="nav-panel" aria-label="Mobile">
            <Link href="/products" onClick={() => setOpen(false)}>
              Shop Yatra
            </Link>
            <Link href="/products" onClick={() => setOpen(false)}>
              Products
            </Link>
            <p className="nav-label">Collections</p>
            {collections.map((item) => (
              <Link key={item.slug} href={`/collections/${item.slug}`}>
                {item.name}
              </Link>
            ))}
            {LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
