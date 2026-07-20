import { generatePageMeta } from "@/lib/seo";
import RegionContent from "../RegionContent";

export const metadata = generatePageMeta({
  title: "Asia Pacific",
  description: "Northwest Capital's Asia Pacific offices in Singapore, Hong Kong, Tokyo, and Sydney. Serving clients across the Asia-Pacific region.",
  path: "/locations/asia-pacific",
});

export default function AsiaPacificPage() {
  return (
    <RegionContent
      region="Asia Pacific"
      tagline="Strategic Access to Asian Markets"
      heroImage="/sliders/vitaly-gariev-y7xUr3aDLX.jpg"
      overview="Northwest Capital's Asia Pacific platform is built around four of the region's most dynamic financial centers. Our Singapore office serves as the regional headquarters, with additional offices in Hong Kong, Tokyo, and Sydney. We provide capital and advisory services to family offices, corporations, and institutional investors across the Asia-Pacific region, with particular depth in real estate financing, private credit, and cross-border investment structuring."
      offices={[
        { city: "Singapore", address: "Marina Bay Financial Centre, Tower 3, Singapore 018982", phone: "+65 6557 0400", email: "singapore@northwestcapital.com", type: "Asia Pacific Headquarters" },
        { city: "Hong Kong", address: "Two International Finance Centre, 8 Finance Street, Central, Hong Kong", phone: "+852 3555 0500", email: "hongkong@northwestcapital.com", type: "Greater China Desk" },
        { city: "Tokyo", address: "Roppongi Hills Mori Tower, 6-10-1 Roppongi, Minato-ku, Tokyo 106-6108", phone: "+81 3 5555 0510", email: "tokyo@northwestcapital.com", type: "Japan Office" },
        { city: "Sydney", address: "60 Margaret Street, Sydney NSW 2000, Australia", phone: "+61 2 5555 0520", email: "sydney@northwestcapital.com", type: "Australia & NZ Desk" },
      ]}
      specialties={["Real Estate Financing", "Private Credit", "Cross-Border Investment", "Wealth Management", "Infrastructure Capital"]}
      team={[
        { name: "Kevin D. Murphy", role: "Director of Lending, APAC", initials: "KM" },
        { name: "Camille J. Okafor", role: "Head of Client Exp., APAC", initials: "CO" },
      ]}
    />
  );
}
