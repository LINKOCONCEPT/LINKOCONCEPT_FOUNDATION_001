import Link from "next/link";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
export const metadata = {
 title: "Experience Gallery | LINKOCONCEPT LTD",
 description: "Explore ideas, discoveries and visual stories across technology, design, nature, engineering, business, art and culture."
};
const collections = [
 ["01","Innovation & Technology","Explore the ideas, tools and breakthroughs reshaping how people live and work.","https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=80","Technology is most powerful when it solves a real human problem."],
 ["02","Architecture & Design","Discover spaces, structures and details where form meets purpose.","https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1100&q=80","Good design balances beauty, clarity, context and function."],
 ["03","Nature & Discovery","A visual journey through remarkable landscapes and the natural world.","https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=80","Nature is a continuous source of patterns, resilience and inspiration."],
 ["04","Lifestyle & Inspiration","Ideas for thoughtful living, creativity, wellbeing and everyday excellence.","https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=80","Small, intentional choices can shape a more considered daily life."],
 ["05","Automotive & Engineering","Appreciate precision, movement and the craft behind modern machines.","https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&q=80","Engineering turns imagination into systems that perform reliably."],
 ["06","Business & Leadership","Stories and principles behind enterprise, strategy and purposeful leadership.","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=80","Sustainable leadership aligns vision with consistent execution."],
 ["07","Art & Creativity","Celebrate visual expression, imagination, craft and creative thinking.","https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=80","Creativity connects observation with new ways of seeing."],
 ["08","World & Culture","Explore places, traditions and the diverse ways people shape the world.","https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1100&q=80","Cultural discovery encourages curiosity, respect and perspective."]
];
export default function ExperienceGalleryPage() {
 return <>
  <section className="inner-hero gallery-hero"><div className="container"><div className="eyebrow">A PLACE TO EXPLORE / LEARN / DISCOVER</div><h1>The Experience Gallery</h1><p>Step beyond products and discover a curated world of ideas, images and stories. Eight collections invite you to pause, explore and see the world from fresh perspectives.</p><div className="gallery-intro-actions"><a className="button button-gold" href="#collections">Explore collections <ArrowUpRight size={17}/></a><span><Sparkles size={16}/> Curiosity has no checkout requirement.</span></div></div></section>
  <section className="gallery-preamble"><div className="container gallery-preamble-inner"><div><span className="small-label">THE VISITOR EXPERIENCE</span><h2>Take your time.<br/><em>Follow your curiosity.</em></h2></div><p>Each collection is a doorway into a different subject. Browse the visual highlights, read the short insight attached to each story, and follow the themes that interest you. The gallery is designed for discovery—not rushed browsing.</p></div></section>
  <section className="gallery-collections" id="collections"><div className="container"><div className="section-heading"><div><div className="eyebrow eyebrow-dark">EIGHT WORLDS TO DISCOVER</div><h2>Explore the <em>collections.</em></h2></div><span className="gallery-count"><Compass size={16}/> 08 CURATED THEMES</span></div>
   <div className="gallery-grid">{collections.map(([n,title,desc,img,fact])=><article className="gallery-card" key={n}><div className="gallery-image-wrap"><img src={img} alt={title+" visual collection"} loading="lazy"/><span className="gallery-number">{n}</span></div><div className="gallery-card-body"><span className="small-label">COLLECTION {n}</span><h3>{title}</h3><p>{desc}</p><div className="gallery-insight"><strong>THE IDEA</strong><span>{fact}</span></div><a className="gallery-explore" href={`https://www.google.com/search?q=${encodeURIComponent(title+" discoveries and stories")}`} target="_blank" rel="noreferrer">Discover this theme <ArrowUpRight size={15}/></a></div></article>)}</div>
  </div></section>
  <section className="gallery-note"><div className="container"><span className="eyebrow">A LIVING COLLECTION</span><h2>There is always<br/><em>more to discover.</em></h2><p>We intend to grow this gallery with original editorial features, verified educational stories and short-form video. New material will be added as it is curated and reviewed.</p><Link className="button button-gold" href="/contact">Share a suggestion <ArrowUpRight size={17}/></Link></div></section>
 </>;
}
