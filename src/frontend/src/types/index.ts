export interface MenuItem {
  name: string;
  price?: string;
  category: "drinks" | "food";
  description?: string;
  image?: string;
}

export interface Amenity {
  name: string;
  icon: string;
  description?: string;
}

export interface GalleryItem {
  id: number;
  label: string;
  src?: string;
}

export interface VenueInfo {
  name: string;
  tagline: string;
  address: string;
  phones: string[];
  hours: string;
  instagram: string;
  rating: string;
  ratingCount: string;
}
