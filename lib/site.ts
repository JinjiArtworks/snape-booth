export const WA_NUMBER = "6281214193143";
export const WA_DISPLAY = "+62 812-1419-3143";
export const IG_URL = "https://www.instagram.com/snape.booth/";

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

const BASE = ["1 operator + 1 technician on site", "Unlimited sessions & prints", "Soft files via QR"];

export const packages = [
  {
    tier: "Essential Moment",
    name: "Standard",
    hours: "3 hours",
    items: [...BASE, "Standard backdrop", "Basic props"],
  },
  {
    tier: "Immersive Experience",
    name: "Signature",
    hours: "3 hours",
    items: [...BASE, "Standard immersive backdrop", "Custom thematic props", "Lighting enhancement"],
  },
  {
    tier: "Immersive Experience",
    name: "Premium",
    hours: "3 hours",
    items: [...BASE, "Thematic immersive backdrop", "Custom thematic props", "Lighting enhancement"],
  },
  {
    tier: "Signature Experience",
    name: "Luxury",
    hours: "3 + 1 hours",
    items: [
      ...BASE,
      "Fully custom immersive backdrop",
      "Fully custom props & print template",
      "Styling & art direction",
      "Priority support",
    ],
  },
];
