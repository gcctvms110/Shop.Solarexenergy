export type ProductKind = "battery" | "inverter";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  kind: ProductKind;
  capacity: string;
  power: string;
  voltage: string;
  protection: string;
  tag?: string;
};

export const products: Product[] = [
  {
    id: "ultra-5kwh-battery",
    slug: "ultra-5kwh-lithium-battery",
    name: "ULTRA 5Kwh Lithium Battery",
    brand: "SOLAREX BATTERIES",
    price: 230000,
    kind: "battery",
    capacity: "5 kWh (from product name)",
    power: "Not listed",
    voltage: "Not listed",
    protection: "Not listed",
    tag: "Top pick",
  },
  {
    id: "ultra-12kw-inverter",
    slug: "ultra-12kw-hybrid-solar-inverter",
    name: "ULTRA 12KW-51.2V IP54 HYBRID Solar Inverter",
    brand: "SOLAREX INVERTERS",
    price: 260000,
    kind: "inverter",
    capacity: "Not listed",
    power: "12 kW (from product name)",
    voltage: "51.2 V (from product name)",
    protection: "IP54 (from product name)",
    tag: "Featured",
  },
  {
    id: "ultra-10kw-inverter",
    slug: "ultra-10kw-hybrid-solar-inverter",
    name: "ULTRA 10KW-51.2V IP54 HYBRID Solar Inverter",
    brand: "SOLAREX INVERTERS",
    price: 230000,
    kind: "inverter",
    capacity: "Not listed",
    power: "10 kW (from product name)",
    voltage: "51.2 V (from product name)",
    protection: "IP54 (from product name)",
  },
  {
    id: "ultra-8kw-inverter",
    slug: "ultra-8kw-hybrid-solar-inverter",
    name: "ULTRA 8KW-51.2V IP54 HYBRID Solar Inverter",
    brand: "SOLAREX INVERTERS",
    price: 220000,
    kind: "inverter",
    capacity: "Not listed",
    power: "8 kW (from product name)",
    voltage: "51.2 V (from product name)",
    protection: "IP54 (from product name)",
  },
  {
    id: "ultra-6kw-inverter",
    slug: "ultra-6kw-hybrid-solar-inverter",
    name: "ULTRA 6KW-51.2V IP54 HYBRID Solar Inverter",
    brand: "SOLAREX INVERTERS",
    price: 130000,
    kind: "inverter",
    capacity: "Not listed",
    power: "6 kW (from product name)",
    voltage: "51.2 V (from product name)",
    protection: "IP54 (from product name)",
  },
  {
    id: "ultra-16kwh-battery",
    slug: "ultra-16kwh-lithium-battery",
    name: "ULTRA 16Kwh Lithium Battery",
    brand: "SOLAREX BATTERIES",
    price: 620000,
    kind: "battery",
    capacity: "16 kWh (from product name)",
    power: "Not listed",
    voltage: "Not listed",
    protection: "Not listed",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function formatPrice(amount: number) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}
