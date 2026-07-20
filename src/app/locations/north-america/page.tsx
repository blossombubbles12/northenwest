import { generatePageMeta } from "@/lib/seo";
import RegionContent from "../RegionContent";

export const metadata = generatePageMeta({
  title: "North America",
  description: "Northwest Capital's North American offices in New York, San Francisco, Chicago, and Toronto. Serving clients across the United States and Canada.",
  path: "/locations/north-america",
});

export default function NorthAmericaPage() {
  return (
    <RegionContent
      region="North America"
      tagline="Headquarters & Primary Markets"
      heroImage="/mufid-majnun-ji0wcfoW7Zc-unsplash.jpg"
      overview="Northwest Capital's North American operations are headquartered in New York and San Francisco, with additional offices in Chicago and Toronto. From these hubs, we serve a diverse client base spanning real estate developers, mid-market companies, institutional investors, and high-net-worth families across the United States and Canada."
      offices={[
        { city: "New York", address: "60 East 42nd Street, Suite 2800, New York, NY 10165", phone: "+1 (212) 555-0180", email: "newyork@northwestcapital.com", type: "Headquarters — Private Lending & Investment Advisory" },
        { city: "San Francisco", address: "One Market Plaza, Suite 1800, San Francisco, CA 94105", phone: "+1 (415) 555-0190", email: "sanfrancisco@northwestcapital.com", type: "Headquarters — Wealth Management & Business Capital" },
        { city: "Chicago", address: "233 South Wacker Drive, Suite 4500, Chicago, IL 60606", phone: "+1 (312) 555-0200", email: "chicago@northwestcapital.com", type: "Regional Office — Commercial Real Estate" },
        { city: "Toronto", address: "100 King Street West, Suite 5600, Toronto, ON M5X 1C9", phone: "+1 (416) 555-0210", email: "toronto@northwestcapital.com", type: "Regional Office — Asset-Based Lending" },
      ]}
      specialties={["Private Lending & Credit", "Commercial Real Estate Financing", "Wealth Management", "Business Capital & Growth", "Asset-Based Lending"]}
      team={[
        { name: "Majeed Kabbara", role: "Co-Founder & CEO", initials: "MK" },
        { name: "HH Prince Mohamed Bin Nawaf Al Saud", role: "Chairman (Independent, Non-Executive)", initials: "MBA" },
        { name: "Khaled Alrubaian", role: "Vice Chairman (Independent, Non-Executive)", initials: "KA" },
        { name: "Waleed Al Hawas", role: "Director Head of Operations", initials: "WA" },
      ]}
    />
  );
}
