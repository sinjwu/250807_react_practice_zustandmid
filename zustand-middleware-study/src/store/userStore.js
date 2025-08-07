import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

const useUserStore = create(
  subscribeWithSelector((set) => ({
    user: { name: "", age: 0 },
    setName: (name) =>
      set((state) => ({
        user: { ...state.user, name },
      })),
    setAge: (age) =>
      set((state) => ({
        user: { ...state.user, age },
      })),
    setUser: (user) => set({ user }),
  }))
);
export default useUserStore;
