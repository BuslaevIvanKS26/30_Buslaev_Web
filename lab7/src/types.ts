export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  brand?: string;
  rating: number;
  stock: number;
  thumbnail?: string;
}

export interface CatFact {
  fact: string;
  length: number;
}

export interface Joke {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

export interface AppState {
  products: Product[];
  favorites: number[];
  catFacts: CatFact[];
  currentAdvice: string | null;
  currentJoke: Joke | null;
  isLoading: boolean;
}