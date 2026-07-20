import { generatePageMeta } from "@/lib/seo";
import RegionContent from "../RegionContent";

export const metadata = generatePageMeta({
  title: "Europe",
  description: "Northwest Capital's European offices in London, Zurich, Frankfurt, and Geneva. Serving clients across the United Kingdom, Switzerland, and continental Europe.",
  path: "/locations/europe",
});

export default function EuropePage() {
  return (
    <RegionContent
      region="Europe"
      tagline="London Hub & Continental Coverage"
      heroImage="/sliders/memento-media-2pPw5Glro5I.jpg"
      overview="Northwest Capital's European operations are anchored in London's Canary Wharf financial district, with additional offices in Zurich, Frankfurt, and Geneva. From these strategic locations, we serve a sophisticated client base of family offices, institutional investors, and multinational corporations across the United Kingdom, Switzerland, the European Union, and beyond."
      offices={[
        { city: "London", address: "One Canada Square, Canary Wharf, London E14 5AB, United Kingdom", phone: "+44 20 7002 8000", email: "london@northwestcapital.com", type: "European Headquarters" },
        { city: "Zurich", address: "Bahnhofstrasse 52, 8001 Zurich, Switzerland", phone: "+41 44 555 0200", email: "zurich@northwestcapital.com", type: "Wealth Management Hub" },
        { city: "Frankfurt", address: "Taunusanlage 8, 60329 Frankfurt am Main, Germany", phone: "+49 69 5555 0220", email: "frankfurt@northwestcapital.com", type: "Continental Europe Desk" },
        { city: "Geneva", address: "Rue de la Corraterie 12, 1204 Geneva, Switzerland", phone: "+41 22 555 0230", email: "geneva@northwestcapital.com", type: "Private Client Services" },
      ]}
      specialties={["Wealth Management", "Investment Advisory", "Private Lending", "Cross-Border Capital Solutions", "Family Office Services"]}
      team={[
        { name: "James O. Whitfield", role: "COO, Europe", initials: "JW" },
        { name: "Alicia R. Fontaine", role: "Director of Wealth Mgmt", initials: "AF" },
        { name: "Nathan R. Pierce", role: "Head of Business Dev, Europe", initials: "NP" },
        { name: "Camille J. Okafor", role: "Head of Client Exp., Europe", initials: "CO" },
      ]}
    />
  );
}
