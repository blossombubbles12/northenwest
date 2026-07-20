import { generatePageMeta } from "@/lib/seo";
import RegionContent from "../RegionContent";

export const metadata = generatePageMeta({
  title: "Middle East",
  description: "Northwest Capital's Middle Eastern offices in Dubai, Abu Dhabi, Doha, and Riyadh. Serving clients across the GCC and broader Middle East region.",
  path: "/locations/middle-east",
});

export default function MiddleEastPage() {
  return (
    <RegionContent
      region="Middle East"
      tagline="Regional Gateway to Capital Markets"
      heroImage="/sliders/memento-media-2pPw5Glro5I.jpg"
      overview="Northwest Capital's Middle Eastern presence is strategically positioned in the region's foremost financial centers. From our Dubai International Financial Centre (DIFC) headquarters and Abu Dhabi Global Market office, we serve sovereign wealth funds, family offices, and high-net-worth individuals across the GCC. Our presence in Doha and Riyadh extends our reach into the rapidly growing Qatari and Saudi markets."
      offices={[
        { city: "Dubai", address: "Burj Khalifa, Level 39, Downtown Dubai, UAE", phone: "+971 4 555 0300", email: "dubai@northwestcapital.com", type: "Middle East Headquarters" },
        { city: "Abu Dhabi", address: "Al Maryah Island, Abu Dhabi Global Market, UAE", phone: "+971 2 555 0310", email: "abudhabi@northwestcapital.com", type: "Capital Markets Desk" },
        { city: "Doha", address: "Commercialbank Plaza, West Bay, Doha, Qatar", phone: "+974 5555 0320", email: "doha@northwestcapital.com", type: "Qatar Office" },
        { city: "Riyadh", address: "King Abdullah Financial District, Riyadh 13519, Saudi Arabia", phone: "+966 11 555 0330", email: "riyadh@northwestcapital.com", type: "Saudi Arabia Office" },
      ]}
      specialties={["Private Lending", "Real Estate Financing", "Sovereign Wealth Advisory", "Shariah-Compliant Solutions", "Cross-Border Investment"]}
      team={[
        { name: "Nathan R. Pierce", role: "Head of Business Dev, MENA", initials: "NP" },
        { name: "Tonya L. Brooks", role: "Head of Project Mgmt", initials: "TB" },
      ]}
    />
  );
}
