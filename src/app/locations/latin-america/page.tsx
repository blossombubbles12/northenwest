import { generatePageMeta } from "@/lib/seo";
import RegionContent from "../RegionContent";

export const metadata = generatePageMeta({
  title: "Latin America",
  description: "Northwest Capital's Latin American offices in São Paulo, Mexico City, Bogotá, and Santiago. Serving clients across Latin America.",
  path: "/locations/latin-america",
});

export default function LatinAmericaPage() {
  return (
    <RegionContent
      region="Latin America"
      tagline="Connecting Emerging Market Opportunities"
      heroImage="/sliders/c-dustin-91AQt9p4Mo8.jpg"
      overview="Northwest Capital's Latin American presence connects global capital with the region's most promising opportunities. From our offices in São Paulo, Mexico City, Bogotá, and Santiago, we serve a growing client base of corporations, family offices, and institutional investors. Our team combines deep local market knowledge with the firm's global resources to provide sophisticated capital solutions across the region."
      offices={[
        { city: "São Paulo", address: "Av. Brigadeiro Faria Lima, 3400, São Paulo, SP 04538-132, Brazil", phone: "+55 11 5555 0600", email: "saopaulo@northwestcapital.com", type: "Latin America Headquarters" },
        { city: "Mexico City", address: "Paseo de la Reforma 300, Colonia Juárez, 06600, Mexico City", phone: "+52 55 5555 0610", email: "mexicocity@northwestcapital.com", type: "Mexico & Central America Desk" },
        { city: "Bogotá", address: "Carrera 7 No. 71-21, Torre B, Bogotá, Colombia", phone: "+57 1 555 0620", email: "bogota@northwestcapital.com", type: "Andean Region Desk" },
        { city: "Santiago", address: "Av. Isidora Goyenechea 3000, Las Condes, Santiago, Chile", phone: "+56 2 2555 0630", email: "santiago@northwestcapital.com", type: "Southern Cone Desk" },
      ]}
      specialties={["Private Lending", "Infrastructure Financing", "Natural Resources Capital", "Cross-Border Advisory", "Wealth Management"]}
      team={[
        { name: "Marcus T. Greene", role: "CFO, Latin America", initials: "MG" },
        { name: "Tonya L. Brooks", role: "Head of Project Mgmt", initials: "TB" },
      ]}
    />
  );
}
