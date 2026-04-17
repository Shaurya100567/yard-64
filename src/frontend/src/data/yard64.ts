import type { Amenity, GalleryItem, MenuItem, VenueInfo } from "@/types";

export const DRINKS: MenuItem[] = [
  {
    name: "Goblet on Fire",
    price: "₹520",
    category: "drinks",
    description:
      "Dramatic flaming cocktail with whisky, citrus, and spiced bitters",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80",
  },
  {
    name: "Detoxicate",
    price: "₹420",
    category: "drinks",
    description: "Refreshing gin, elderflower, cucumber, and fresh lime soda",
    image:
      "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80",
  },
  {
    name: "Bonita 64",
    price: "₹480",
    category: "drinks",
    description:
      "House signature with tequila, passion fruit, and chilli salt rim",
    image:
      "https://images.unsplash.com/photo-1582106245687-cbb466a9f07f?w=400&q=80",
  },
  {
    name: "Serial Chiller",
    price: "₹390",
    category: "drinks",
    description: "Vodka, blue curaçao, lychee, and coconut water on ice",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
  },
  {
    name: "Yard Punch",
    price: "₹450",
    category: "drinks",
    description: "Tropical rum punch with pineapple, grenadine, and mint",
    image:
      "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=80",
  },
  {
    name: "Mojo",
    price: "₹400",
    category: "drinks",
    description: "Rum, fresh mint, lime, and sugarcane juice from the press",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80",
  },
  {
    name: "Musk",
    price: "₹490",
    category: "drinks",
    description:
      "Smoky mezcal, muddled blackberries, honey, and cardamom bitters",
    image:
      "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&q=80",
  },
];

export const FOOD: MenuItem[] = [
  {
    name: "Tandoori Platter",
    price: "₹549",
    category: "food",
    description:
      "Assorted tikkas, seekh kebabs, and grilled vegetables from the clay oven",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80",
  },
  {
    name: "Burn Garlic Rice",
    price: "₹299",
    category: "food",
    description:
      "Wok-tossed jasmine rice with charred garlic, spring onion, and sesame oil",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
  },
  {
    name: "Cajun Chicken Pizza",
    price: "₹449",
    category: "food",
    description:
      "Crispy thin crust with spiced chicken, jalapeños, and chipotle drizzle",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
  },
  {
    name: "Marinara Pasta",
    price: "₹349",
    category: "food",
    description:
      "Al dente penne in slow-cooked San Marzano tomato sauce with fresh basil",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80",
  },
  {
    name: "Teriyaki Chicken",
    price: "₹499",
    category: "food",
    description:
      "Glazed grilled chicken breast with sesame fried rice and pickled ginger",
    image:
      "https://images.unsplash.com/photo-1598514982901-08f89462c274?w=400&q=80",
  },
  {
    name: "Veg Herb Rice with Pesto",
    price: "₹329",
    category: "food",
    description:
      "Aromatic basmati tossed with garden herbs, toasted pine nuts, and basil pesto",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80",
  },
  {
    name: "Roasted Papad",
    price: "₹149",
    category: "food",
    description:
      "Crispy lentil crackers with trio of chutneys — mint, tamarind, and spiced mango",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80",
  },
];

export const AMENITIES: Amenity[] = [
  {
    name: "Full Bar",
    icon: "Wine",
    description: "Extensive selection of spirits, wines, and craft cocktails",
  },
  {
    name: "Live Music",
    icon: "Music",
    description: "Live music performances every weekend",
  },
  {
    name: "DJ Nights",
    icon: "Disc3",
    description: "Top DJs spinning the hottest tracks till 1:30 AM",
  },
  {
    name: "Dance Floor",
    icon: "Zap",
    description: "Dedicated dance floor with premium sound system",
  },
  {
    name: "Live Sports",
    icon: "Tv",
    description: "Large screens streaming live sporting events",
  },
  {
    name: "Free Wi-Fi",
    icon: "Wifi",
    description: "High-speed complimentary Wi-Fi throughout the venue",
  },
  {
    name: "Free Parking",
    icon: "Car",
    description: "Complimentary valet and self-parking available",
  },
  {
    name: "Booth Seating",
    icon: "Sofa",
    description: "Plush private booth seating for intimate gatherings",
  },
  {
    name: "Lounge Seating",
    icon: "Armchair",
    description: "Premium lounge sofas and low-table seating areas",
  },
  {
    name: "Private Dining",
    icon: "UtensilsCrossed",
    description: "Exclusive private dining rooms for corporate events",
  },
  {
    name: "Kid Friendly",
    icon: "Baby",
    description: "Welcoming atmosphere for families during early hours",
  },
  {
    name: "Veg & Jain",
    icon: "Leaf",
    description: "Dedicated vegetarian and Jain menu options available",
  },
  {
    name: "Happy Hours",
    icon: "Clock",
    description: "Daily happy hour specials from 4 PM to 8 PM",
  },
  {
    name: "Stags Allowed",
    icon: "Users",
    description: "All guests welcome — stag entry permitted every night",
  },
  {
    name: "Smoking Zone",
    icon: "Wind",
    description: "Designated outdoor smoking lounge with proper ventilation",
  },
  {
    name: "Birthday Events",
    icon: "PartyPopper",
    description: "Special birthday packages with customised décor and cake",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    label: "The Lounge",
    src: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=85",
  },
  {
    id: 3,
    label: "Signature Cocktails",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=85",
  },
  {
    id: 4,
    label: "DJ Set",
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=85",
  },
  {
    id: 5,
    label: "Bar Counter",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=85",
  },
  {
    id: 6,
    label: "Private Booth",
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=85",
  },
  {
    id: 7,
    label: "Dance Floor",
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&q=85",
  },
  {
    id: 8,
    label: "Premium Dining",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
  },
];

export const VENUE_INFO: VenueInfo = {
  name: "Yard 64",
  tagline: "Mumbai's Definitive Nightlife Address",
  address: "New Link Road, Opp. Toyota Showroom, Malad West, Mumbai – 400064",
  phones: ["+91 79771 43040", "+91 89508 22798"],
  hours: "Daily 4:00 PM – 1:30 AM",
  instagram: "@yard64official",
  rating: "4.3",
  ratingCount: "2,800+",
};
