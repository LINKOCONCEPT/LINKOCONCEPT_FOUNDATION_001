import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <Link href="/" className="brand footer-logo"><Image src="/linkoconcept-master-logo.webp" alt="LINKOCONCEPT master logo" width={180} height={66} className="brand-logo" /></Link>
        <p>Powerful technology with simple appearance.<br />Built with intention, structured with discipline, and designed to last.</p>
        <p className="footer-legal">LINKOCONCEPT LTD · CAC RC 10040021</p>
      </div>
      <div className="footer-column"><span className="footer-heading">EXPLORE</span>
        <Link href="/about">About us</Link><Link href="/showroom">Product showroom</Link><Link href="/experience-gallery">Experience gallery</Link><Link href="/services">Services</Link><Link href="/portfolio">Portfolio</Link>
      </div>
      <div className="footer-column"><span className="footer-heading">CORPORATE OFFICE</span>
        <a href="mailto:linkoconcept@gmail.com"><Mail size={15}/> linkoconcept@gmail.com</a>
        <a href="tel:+2349036518088"><Phone size={15}/> +234 903 651 8088</a>
        <span className="footer-address"><MapPin size={15}/> No. 19 Onukogu Street, Ikenegbu Layout</span>
        <Link href="/contact">Contact our team <ArrowUpRight size={15}/></Link>
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} LINKOCONCEPT LTD. All rights reserved.</span><div><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/corporate-information">Corporate information</Link></div></div>
  </footer>;
}
