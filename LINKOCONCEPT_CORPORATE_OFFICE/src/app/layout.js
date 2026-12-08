import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata = {
  metadataBase: new URL("https://linkoconcept-foundation-001.vercel.app"),
  title: { default: "LINKOCONCEPT LTD | Powerful Technology with Simple Appearance", template: "%s | LINKOCONCEPT LTD" },
  description: "LINKOCONCEPT LTD builds considered digital experiences and practical technology solutions. Built with intention, structured with discipline, and designed to last.",
  applicationName: "LINKOCONCEPT LTD",
  openGraph: { title: "LINKOCONCEPT LTD", description: "Powerful technology with simple appearance.", type: "website" }
};
export default function RootLayout({ children }) {
 return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
}
