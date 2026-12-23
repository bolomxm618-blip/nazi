export type ProductPlan = {
  id: string;
  name: string;
  label: string;
  price: number;
  duration?: string;
  description?: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  label: string;
  tag: string;
  desc: string;
  tone: string;
  category?: string;
  status?: "online" | "updating" | "offline";
  description?: string;
  image?: string;
  plans: ProductPlan[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "panel-basic",
    name: "Panel Basic",
    price: 5,
    label: "PANEL",
    tag: "PANEL",
    desc: "Funciones esenciales visuales y estabilidad para Free Fire.",
    tone: "crimson",
    category: "Panel",
    status: "online",
    description: "Funciones esenciales visuales y estabilidad para Free Fire.",
    image: "/productos/MENUVISUAL.png",
    plans: [
      { id: "7d", name: "7 Días", label: "7 Días", price: 5, duration: "7d", description: "Acceso por 7 días" },
      { id: "30d", name: "30 Días", label: "30 Días", price: 12, duration: "30d", description: "Acceso mensual" },
    ],
  },
  {
    slug: "panel-supreme",
    name: "Panel Supreme",
    price: 8,
    label: "PANEL",
    tag: "PANEL",
    desc: "Versión avanzada con mayor precisión y soporte prioritario.",
    tone: "ember",
    category: "Panel",
    status: "online",
    description: "Versión avanzada con mayor precisión y soporte prioritario.",
    image: "/productos/panelIOS.png",
    plans: [
      { id: "7d", name: "7 Días", label: "7 Días", price: 8, duration: "7d", description: "Acceso semanal" },
      { id: "30d", name: "30 Días", label: "30 Días", price: 18, duration: "30d", description: "Acceso mensual" },
    ],
  },
  {
    slug: "panel-complex",
    name: "Panel Complex",
    price: 12,
    label: "PANEL",
    tag: "PANEL",
    desc: "Configuración completa para movilador, iOS y Android.",
    tone: "obsidian",
    category: "Panel",
    status: "online",
    description: "Configuración completa para movilador, iOS y Android.",
    image: "/productos/mobilador.png",
    plans: [
      { id: "30d", name: "30 Días", label: "30 Días", price: 12, duration: "30d", description: "Acceso mensual" },
      { id: "life", name: "Lifetime", label: "Lifetime", price: 25, duration: "Permanent", description: "Acceso permanente" },
    ],
  },
  {
    slug: "bypass-uid",
    name: "Bypass UID",
    price: 10,
    label: "BYPASS",
    tag: "BYPASS",
    desc: "Protección y bypass por UID con activación rápida.",
    tone: "crimson",
    category: "Bypass",
    status: "online",
    description: "Protección y bypass por UID con activación rápida.",
    image: "/productos/bypass.png",
    plans: [
      { id: "7d", name: "7 Días", label: "7 Días", price: 10, duration: "7d", description: "Acceso por 7 días" },
      { id: "30d", name: "30 Días", label: "30 Días", price: 22, duration: "30d", description: "Acceso mensual" },
    ],
  },
  {
    slug: "olograma-android",
    name: "Olograma Android",
    price: 9,
    label: "ANDROID",
    tag: "ANDROID",
    desc: "Módulo visual holográfico optimizado para dispositivos Android.",
    tone: "ember",
    category: "Android",
    status: "online",
    description: "Módulo visual holográfico optimizado para dispositivos Android.",
    image: "/productos/Olograma%20Android.png",
    plans: [
      { id: "7d", name: "7 Días", label: "7 Días", price: 9, duration: "7d", description: "Acceso semanal" },
      { id: "30d", name: "30 Días", label: "30 Días", price: 20, duration: "30d", description: "Acceso mensual" },
    ],
  },
  {
    slug: "panel-ios",
    name: "Panel iOS",
    price: 15,
    label: "IOS",
    tag: "IOS",
    desc: "Panel dedicado para iOS con rendimiento fluido y estable.",
    tone: "obsidian",
    category: "iOS",
    status: "online",
    description: "Panel dedicado para iOS con rendimiento fluido y estable.",
    image: "/productos/panelIOS.png",
    plans: [
      { id: "7d", name: "7 Días", label: "7 Días", price: 15, duration: "7d", description: "Acceso semanal" },
      { id: "30d", name: "30 Días", label: "30 Días", price: 30, duration: "30d", description: "Acceso mensual" },
    ],
  },
];

export const products = PRODUCTS;

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return getProductBySlug(slug);
}