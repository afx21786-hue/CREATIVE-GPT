export interface Shop {
  id: string;
  name: string;
  description: string;
  rating: number;
  image: string; // Store photo URL
  logo: string; // Logo URL
  category: string;
  tags: string[];
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  sizes: string[];
  colors: string[];
}

export const MOCK_SHOPS: Shop[] = [
  {
    id: "shop-1",
    name: "NOCTURNAL",
    description: "Dark avant-garde streetwear for the night.",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1529139574466-a302c27e3844?q=80&w=2070&auto=format&fit=crop",
    logo: "https://images.unsplash.com/photo-1578375050457-a70faa12dda7?q=80&w=300&auto=format&fit=crop",
    category: "Streetwear",
    tags: ["Avant-garde", "Dark", "Minimal"]
  },
  {
    id: "shop-2",
    name: "NEON RIOT",
    description: "Bold colors and graphic tees for the bold.",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=2069&auto=format&fit=crop",
    logo: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=300&auto=format&fit=crop",
    category: "Casual",
    tags: ["Graphic", "Colorful", "Oversized"]
  },
  {
    id: "shop-3",
    name: "CYBER ZEN",
    description: "Futuristic cuts meeting traditional comfort.",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2000&auto=format&fit=crop",
    logo: "https://images.unsplash.com/photo-1611339555312-e607c90352fd?q=80&w=300&auto=format&fit=crop",
    category: "Techwear",
    tags: ["Techwear", "Functional", "Futuristic"]
  },
  {
    id: "shop-4",
    name: "VINTAGE VAULT",
    description: "Curated 90s and 00s rare finds.",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1555529771-835f59fc5efe?q=80&w=2000&auto=format&fit=crop",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8e3a7eef?q=80&w=300&auto=format&fit=crop",
    category: "Vintage",
    tags: ["90s", "Thrift", "Rare"]
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    shopId: "shop-1",
    name: "Void Runner Hoodie",
    price: 120,
    images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop"],
    description: "Heavyweight cotton hoodie with distressed details.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"]
  },
  {
    id: "prod-2",
    shopId: "shop-1",
    name: "Shadow Cargo Pants",
    price: 150,
    images: ["https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2000&auto=format&fit=crop"],
    description: "Tech-fleece cargo pants with multiple pockets.",
    sizes: ["30", "32", "34", "36"],
    colors: ["Black"]
  },
  {
    id: "prod-3",
    shopId: "shop-2",
    name: "Electric Tee",
    price: 45,
    images: ["https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=2069&auto=format&fit=crop"],
    description: "Oversized tee with neon puff print.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"]
  },
  {
    id: "prod-4",
    shopId: "shop-3",
    name: "Shell Jacket v2",
    price: 280,
    images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop"],
    description: "Waterproof shell jacket with articulated sleeves.",
    sizes: ["M", "L", "XL"],
    colors: ["Olive", "Black"]
  }
];
