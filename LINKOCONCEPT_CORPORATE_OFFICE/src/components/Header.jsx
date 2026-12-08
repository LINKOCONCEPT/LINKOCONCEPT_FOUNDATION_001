"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["About", "/about"], ["Products", "/products"], ["Showroom", "/showroom"],
  ["Experience Gallery", "/experience-gallery"], ["Services", "/services"],
  ["Portfolio", "/portfolio"], ["Contact", "/contact"]
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="brand" aria-label="LINKOCONCEPT LTD home" onClick={() => setOpen(false)}>
        <Image src="/linkoconcept-master-logo.webp" alt="LINKOCONCEPT master logo" width={190} height={70} priority className="brand-logo" />
        <span className="brand-legal">LINKOCONCEPT LTD<small>CAC RC 10040021</small></span>
      </Link>
      <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Enquire <ArrowUpRight size={15} /></Link>
      </nav>
    </div>
  </header>;
}
