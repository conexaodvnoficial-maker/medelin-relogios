export interface Product {
  id: number;
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  stars: number;
  text: string;
  author: string;
}

export interface Artist {
  id: number;
  name: string;
  image: string;
}

export interface ProductCardProps {
  product: Product;
  whatsappLink: string;
  onInteract: () => void;
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
  onInteract: () => void;
}

export interface ArtistCardProps {
  artist: Artist;
  onInteract: () => void;
}