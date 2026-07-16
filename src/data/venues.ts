export type Venue = {
  slug: string;
  name: string;
  type: "Coworking" | "Café" | "Studio";
  city: string;
  neighborhood: string;
  address: string;
  perks: string[];
  hours: string;
  present: number; // members currently checked in
  capacity: number;
  wifiMbps: number;
  image: string; // gradient hint
};

export const venueCities = ["All cities", "Hyderabad", "Bangalore", "Vijayawada", "Visakhapatnam"] as const;
export const venueTypes = ["All types", "Coworking", "Café", "Studio"] as const;

export const venues: Venue[] = [
  { slug: "workflo-madhapur", name: "Workflo Madhapur", type: "Coworking", city: "Hyderabad", neighborhood: "Madhapur", address: "Plot 22, Hitech City Rd", perks: ["Day pass at 20% off", "Free filter coffee", "Meeting room 1hr/day"], hours: "8am – 10pm", present: 12, capacity: 80, wifiMbps: 300, image: "from-[#1E3FA8] to-[#6B9AFF]" },
  { slug: "roastery-jubilee", name: "Roastery Coffee — Jubilee", type: "Café", city: "Hyderabad", neighborhood: "Jubilee Hills", address: "Rd No. 36, Jubilee Hills", perks: ["Buy 1 get 1 filter coffee", "Reserved corner tables"], hours: "7am – 11pm", present: 5, capacity: 30, wifiMbps: 120, image: "from-[#2B5CE6] to-[#6B9AFF]" },
  { slug: "91springboard-koramangala", name: "91Springboard Koramangala", type: "Coworking", city: "Bangalore", neighborhood: "Koramangala", address: "80 Feet Rd, 4th Block", perks: ["₹300 day pass", "Podcast studio access"], hours: "24/7", present: 24, capacity: 220, wifiMbps: 500, image: "from-[#1E3FA8] to-[#2B5CE6]" },
  { slug: "third-wave-indira", name: "Third Wave Coffee — Indiranagar", type: "Café", city: "Bangalore", neighborhood: "Indiranagar", address: "100 Feet Rd, 12th Main", perks: ["10% off all drinks", "Fast wifi"], hours: "7:30am – 11pm", present: 8, capacity: 40, wifiMbps: 200, image: "from-[#2B5CE6] to-[#6B9AFF]" },
  { slug: "innov8-benz-circle", name: "Innov8 Benz Circle", type: "Coworking", city: "Vijayawada", neighborhood: "Benz Circle", address: "MG Rd, Benz Circle", perks: ["₹250 day pass", "Free meeting room"], hours: "9am – 9pm", present: 3, capacity: 60, wifiMbps: 200, image: "from-[#1E3FA8] to-[#6B9AFF]" },
  { slug: "beach-road-studio", name: "Beach Road Studio", type: "Studio", city: "Visakhapatnam", neighborhood: "Beach Road", address: "Ramakrishna Beach Rd", perks: ["Podcast/video studio 25% off", "Community lounge"], hours: "10am – 8pm", present: 2, capacity: 25, wifiMbps: 250, image: "from-[#2B5CE6] to-[#6B9AFF]" },
  { slug: "blue-tokai-hitec", name: "Blue Tokai — HITEC City", type: "Café", city: "Hyderabad", neighborhood: "HITEC City", address: "Cyber Towers Rd", perks: ["Complimentary refills", "Silent hour 3–5pm"], hours: "8am – 10pm", present: 6, capacity: 45, wifiMbps: 150, image: "from-[#2B5CE6] to-[#6B9AFF]" },
  { slug: "wework-galaxy", name: "WeWork Galaxy", type: "Coworking", city: "Bangalore", neighborhood: "Residency Rd", address: "43 Residency Rd", perks: ["Hot desk day pass", "Micro-roasters coffee"], hours: "24/7", present: 31, capacity: 350, wifiMbps: 500, image: "from-[#1E3FA8] to-[#2B5CE6]" },
];

export const presenceMembers = [
  { name: "Aditi R.", role: "Founder", memberId: "TKH-TG-HYD-00127", venue: "workflo-madhapur" },
  { name: "Rahul K.", role: "Operator", memberId: "TKH-TG-HYD-00201", venue: "workflo-madhapur" },
  { name: "Sana P.", role: "Designer", memberId: "TKH-TG-HYD-00302", venue: "workflo-madhapur" },
  { name: "Vikram I.", role: "Engineer", memberId: "TKH-KA-BLR-00088", venue: "91springboard-koramangala" },
  { name: "Neha S.", role: "PM", memberId: "TKH-KA-BLR-00201", venue: "91springboard-koramangala" },
];
