"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/config/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="KRAVE home" onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true"><i /><i /></span>
        <span className="brand-copy"><strong>KRAVE</strong><small>PERSONAL PORTFOLIO</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <span className="nav-signal" aria-hidden="true" />
        {navigation.map((item) => { const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)); return <Link key={item.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined} href={item.href}>{item.label}</Link>; })}
      </nav>
      <Link className="header-cta" href="/contact">Contact details <ArrowUpRight size={15} /></Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
          {navigation.map((item) => { const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)); return <Link key={item.href} href={item.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} /></Link>; })}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
