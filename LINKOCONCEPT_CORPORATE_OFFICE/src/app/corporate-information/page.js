import { ArrowUpRight, Building2, ShieldCheck, Landmark } from "lucide-react";
export const metadata = { title: "Corporate Information | LINKOCONCEPT LTD" };
export default function CorporateInformationPage() {
 return <>
  <section className="inner-hero"><div className="container"><div className="eyebrow">LINKOCONCEPT LTD / CORPORATE INFORMATION</div><h1>Built with intention.</h1><p>Corporate identity and official contact information.</p></div></section>
  <section className="content-section"><div className="container"><div className="content-grid">
   <article className="info-card"><Building2/><h3>Registered identity</h3><p><strong>LINKOCONCEPT LTD</strong><br/>CAC Registration Number: RC 10040021</p></article>
   <article className="info-card"><ShieldCheck/><h3>Our principle</h3><p>Powerful technology with simple appearance. We build with intention, structure with discipline and design to last.</p></article>
   <article className="info-card"><Landmark/><h3>Corporate office</h3><p>No. 19 Onukogu Street, Ikenegbu Layout<br/>Email: linkoconcept@gmail.com<br/>Telephone: +234 903 651 8088</p></article>
   <article className="info-card"><h3>Corporate payment information</h3><p>For verified corporate payment instructions, please contact the company through its official email or telephone. Confirm beneficiary details independently before transferring funds.</p></article>
  </div></div></section>
 </>;
}
