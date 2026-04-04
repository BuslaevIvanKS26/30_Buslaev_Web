import { create } from "zustand";
import type { AppState, Product, CatFact, Joke } from "./types";

interface AppStore extends AppState {
  setProducts: (products: Product[]) => void;
  addFavorite: (id: number) => void;
  removeFavorite: (id: number) => void;
  setCatFacts: (facts: CatFact[]) => void;
  setCurrentAdvice: (advice: string) => void;
  setCurrentJoke: (joke: Joke) => void;
  setLoading: (status: boolean) => void;
  fetchInitialData: () => Promise<void>;
}

export const useAppStore = create<AppStore>((set, get) => ({
  products: [],
  favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
  catFacts: [],
  currentAdvice: null,
  currentJoke: null,
  isLoading: false,

  setProducts: (products) => set({ products }),

  addFavorite: (id) => {
    const newFavorites = [...get().favorites, id];
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    set({ favorites: newFavorites });
  },

  removeFavorite: (id) => {
    const newFavorites = get().favorites.filter((fid) => fid !== id);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    set({ favorites: newFavorites });
  },

  setCatFacts: (facts) => set({ catFacts: facts }),
  setCurrentAdvice: (advice) => set({ currentAdvice: advice }),
  setCurrentJoke: (joke) => set({ currentJoke: joke }),
  setLoading: (status) => set({ isLoading: status }),

  fetchInitialData: async () => {
    set({ isLoading: true });
    try {
      const productsRes = await fetch(
        "https://dummyjson.com/products?limit=20",
      );
      const productsData = await productsRes.json();

      const factsRes = await fetch("https://catfact.ninja/facts?limit=5");
      const factsData = await factsRes.json();

      set({
        products: productsData.products,
        catFacts: factsData.data || [],
        isLoading: false,
      });
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
    }
  },
}));
