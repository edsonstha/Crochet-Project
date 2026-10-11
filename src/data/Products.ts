import type { Timestamp } from "firebase/firestore";

export type Product = {
  id: string;
  name: string;
  price: string;
  category: string;
  src?: string;
  sec?: string;
  description: string;
  available: boolean;
  keyword: string[];
  /** Cloudinary public ID of the main image when uploaded through the admin. */
  imagePath?: string;
  /** Cloudinary public ID of the secondary image when uploaded through the admin. */
  secImagePath?: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
};

/** Shape used when creating or updating a product document. */
export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
export const products: Product[] = [
  {
    id: "1",
    name: "Crochet Bunny Toy",
    price: "1000",
    category: "Toys",
    src: "/items/product1.png",
    sec: "/items/product1.1.png",
    description: "Adorable handmade crochet bunny with soft cotton yarn. Perfect for babies and toddlers — gentle, safe, and huggable.",
    available: true,
    keyword: ["bunny", "toy", "animal", "amigurumi", "baby", "gift", "cotton"]
  },
  {
    id: "2",
    name: "Crochet Tote Bag",
    price: "1500",
    category: "Bags",
    src: "/items/product2.png",
    sec: "/items/product2.1.png",
    description: "Stylish eco-friendly tote bag hand-crocheted with durable cotton yarn. Spacious, lightweight, and perfect for everyday use.",
    available: false,
    keyword: ["tote", "bag", "eco-friendly", "cotton", "everyday", "shopping", "lightweight"]
  },
  {
    id: "3",
    name: "Crochet Doll",
    price: "1800",
    category: "Dolls",
    src: "/items/product3.png",
    sec: "/items/product3.1.png",
    description: "Handcrafted amigurumi doll with detailed stitching and cute outfit. A timeless keepsake gift for little ones.",
    available: true,
    keyword: ["doll", "amigurumi", "girl", "keepsake", "gift", "handcrafted", "stuffed"]
  },
  {
    id: "4",
    name: "Baby Rattle",
    price: "500",
    category: "Rattles",
    src: "/items/product4.png",
    sec: "/items/product4.1.png",
    description: "Soft crochet rattle with a gentle wooden ring inside. Safe for tiny hands and soothing for teething babies.",
    available: false,
    keyword: ["rattle", "baby", "wooden", "teething", "soothing", "safe", "infant"]
  },
  {
    id: "5",
    name: "Crochet Teether",
    price: "450",
    category: "Teethers",
    src: "/items/product5.png",
    sec: "/items/product5.1.png",
    description: "Natural wooden teether wrapped in soft crochet yarn. Gentle on gums and easy for babies to grip.",
    available: true,
    keyword: ["teether", "wooden", "baby", "gums", "natural", "grip", "teething"]
  },
  {
    id: "6",
    name: "Crochet Baby Blanket",
    price: "2500",
    category: "Clothing",
    src: "/items/product6.png",
    sec: "/items/product6.1.png",
    description: "Cozy hand-crocheted blanket made with premium baby-safe yarn. Warm, breathable, and perfect for naps.",
    available: true,
    keyword: ["blanket", "baby", "cozy", "warm", "breathable", "nap", "premium"]
  },
  {
    id: "7",
    name: "Crochet Sweater",
    price: "2200",
    category: "Clothing",
    src: "/items/product7.png",
    sec: "/items/product7.1.png",
    description: "Handmade crochet sweater with a soft, breathable weave. Stylish, warm, and perfect for chilly days.",
    available: false,
    keyword: ["sweater", "warm", "breathable", "winter", "cozy", "knit", "wearable"]
  },
  {
    id: "8",
    name: "Crochet Flower Keychain",
    price: "250",
    category: "Accessories",
    src: "/items/product8.png",
    sec: "/items/product8.1.png",
    description: "Cute mini crochet flower keychain — a tiny handmade charm to brighten your keys or bag.",
    available: true,
    keyword: ["keychain", "flower", "mini", "charm", "cute", "accessory", "small"]
  },
  {
    id: "9",
    name: "Crochet Elephant Toy",
    price: "1200",
    category: "Toys",
    src: "/items/product9.png",
    sec: "/items/product9.1.png",
    description: "Sweet amigurumi elephant with floppy ears and soft yarn. A comforting cuddle buddy for babies.",
    available: false,
    keyword: ["elephant", "toy", "animal", "amigurumi", "baby", "cuddle", "soft"]
  },
  {
    id: "10",
    name: "Crochet Shoulder Bag",
    price: "1700",
    category: "Bags",
    src: "/items/product10.png",
    sec: "/items/product10.1.png",
    description: "Trendy hand-crocheted shoulder bag with a sturdy strap and roomy interior. A stylish everyday accessory.",
    available: true,
    keyword: ["shoulder", "bag", "strap", "roomy", "trendy", "everyday", "accessory"]
  },
  {
    id: "11",
    name: "Crochet Elephant Toy",
    price: "1200",
    category: "Toys",
    src: "/items/product4.png",
    sec: "/items/product4.1.png",
    description: "Sweet amigurumi elephant with floppy ears and soft yarn. A comforting cuddle buddy for babies.",
    available: false,
    keyword: ["elephant", "toy", "animal", "amigurumi", "baby", "cuddle", "soft"]
  }
];