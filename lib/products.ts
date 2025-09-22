export interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
  continent: string
  style: string
  featured: boolean
  customization: {
    sizes: Array<{ name: string; price: number }>
    frameColors: string[]
    orientations: string[]
  }
}

// Mock product data - in a real app this would come from a database
export const products: Product[] = [
  {
    id: "1",
    name: "Vintage World Map",
    description:
      "A beautifully detailed vintage-style world map with aged parchment aesthetic. Perfect for adding a classic touch to any room.",
    price: 89.99,
    images: [
      "/vintage-world-map-with-aged-parchment-texture.jpg",
      "/vintage-world-map-close-up-detail.jpg",
      "/vintage-world-map-in-elegant-frame.jpg",
    ],
    category: "World Maps",
    continent: "World",
    style: "Vintage",
    featured: true,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood", "Dark Wood", "Gold"],
      orientations: ["Landscape", "Portrait"],
    },
  },
  {
    id: "2",
    name: "Modern Europe Map",
    description:
      "Contemporary European map with clean lines and modern typography. Ideal for modern and minimalist interiors.",
    price: 79.99,
    images: [
      "/modern-minimalist-europe-map-with-clean-typography.jpg",
      "/modern-europe-map-detail-view.jpg",
      "/modern-europe-map-in-white-frame.jpg",
    ],
    category: "Continental Maps",
    continent: "Europe",
    style: "Modern",
    featured: true,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood", "Dark Wood"],
      orientations: ["Landscape", "Portrait"],
    },
  },
  {
    id: "3",
    name: "Artistic Asia Pacific",
    description:
      "Artistic interpretation of the Asia Pacific region with watercolor-style elements and elegant design.",
    price: 94.99,
    images: [
      "/artistic-watercolor-asia-pacific-map-with-elegant-.jpg",
      "/artistic-asia-pacific-map-detail.jpg",
      "/artistic-asia-pacific-map-in-natural-wood-frame.jpg",
    ],
    category: "Continental Maps",
    continent: "Asia",
    style: "Artistic",
    featured: false,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood", "Dark Wood", "Gold"],
      orientations: ["Landscape", "Portrait"],
    },
  },
  {
    id: "4",
    name: "Classic North America",
    description:
      "Traditional North American map with detailed topographical features and classic cartographic styling.",
    price: 84.99,
    images: [
      "/classic-north-america-map-with-topographical-detai.jpg",
      "/classic-north-america-map-close-up.jpg",
      "/classic-north-america-map-in-dark-wood-frame.jpg",
    ],
    category: "Continental Maps",
    continent: "North America",
    style: "Classic",
    featured: true,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood", "Dark Wood"],
      orientations: ["Landscape", "Portrait"],
    },
  },
  {
    id: "5",
    name: "Minimalist Africa",
    description:
      "Clean, minimalist design showcasing the African continent with subtle color palette and modern aesthetics.",
    price: 79.99,
    images: [
      "/minimalist-africa-map-with-clean-design-and-subtle.jpg",
      "/minimalist-africa-map-detail-view.jpg",
      "/minimalist-africa-map-in-black-frame.jpg",
    ],
    category: "Continental Maps",
    continent: "Africa",
    style: "Minimalist",
    featured: false,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood"],
      orientations: ["Landscape", "Portrait"],
    },
  },
  {
    id: "6",
    name: "Vintage South America",
    description:
      "Beautifully aged South American map with vintage explorer aesthetic and detailed geographical features.",
    price: 89.99,
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    category: "Continental Maps",
    continent: "South America",
    style: "Vintage",
    featured: false,
    customization: {
      sizes: [
        { name: '12" x 16"', price: 0 },
        { name: '16" x 20"', price: 20 },
        { name: '20" x 24"', price: 40 },
        { name: '24" x 36"', price: 80 },
      ],
      frameColors: ["Black", "White", "Natural Wood", "Dark Wood", "Gold"],
      orientations: ["Landscape", "Portrait"],
    },
  },
]

export const getProducts = (): Product[] => products

export const getProduct = (id: string): Product | undefined => {
  return products.find((product) => product.id === id)
}

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured)
}

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category)
}

export const getProductsByContinent = (continent: string): Product[] => {
  return products.filter((product) => product.continent === continent)
}

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.continent.toLowerCase().includes(lowercaseQuery) ||
      product.style.toLowerCase().includes(lowercaseQuery),
  )
}
