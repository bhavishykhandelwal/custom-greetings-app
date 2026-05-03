import { create } from "zustand";

type UserState = {
  name: string;
  profile: string;
  setUser: (name: string, profile: string) => void;
};

export const useUserStore = create<UserState>((set) => ({
  name: "",
  profile: "",
  setUser: (name, profile) => set({ name, profile }),
}));