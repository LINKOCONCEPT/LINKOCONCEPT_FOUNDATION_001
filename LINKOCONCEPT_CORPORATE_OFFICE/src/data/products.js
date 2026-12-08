export const products = [
  {
    number: "001", name: "LUXECUTS SALON", monogram: "LC",
    category: "SALON EXPERIENCE", type: "WEB PLATFORM",
    status: "FEATURED SHOWCASE",
    description: "A premium salon website concept with online booking and management functionality.",
    href: "https://luxecuts-ow.vercel.app/", featured: true
  },
  ...Array.from({ length: 15 }, (_, index) => ({
    number: String(index + 2).padStart(3, "0"),
    name: "Reserved product position", monogram: String(index + 2).padStart(2, "0"),
    category: "FUTURE PRODUCT", type: "RESERVED",
    status: "NOT YET RELEASED",
    description: "This showroom position is reserved for a future LINKOCONCEPT product. No product is being represented as available until it is ready.",
    href: "/contact", featured: false
  }))
];
