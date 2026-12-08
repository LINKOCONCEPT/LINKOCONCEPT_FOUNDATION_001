import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
export const metadata = { title: "Product Showroom | LINKOCONCEPT LTD", description: "Explore the LINKOCONCEPT product showroom." };
export default function ShowroomPage() {
 return <>
  <section className="inner-hero"><div className="container"><div className="eyebrow">LINKOCONCEPT LTD / SHOWROOM</div><h1>Our product showroom</h1><p>A growing collection of practical digital products, developed with intention and released when ready.</p></div></section>
  <section className="content-section"><div className="container">
   <div className="status-note">Sixteen positions form our planned showroom capacity. LUXECUTS SALON is the current featured showcase; reserved positions are future capacity, not completed products or offers for sale.</div>
   <div className="showroom-grid">{products.map(product => <ProductCard key={product.number} product={product}/>)}</div>
  </div></section>
 </>;
}
