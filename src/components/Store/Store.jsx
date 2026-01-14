import { create } from "zustand";

const useStore = create((set) => ({
  // Language management
  language: "English",
  setLanguage: (lang) => set({ language: lang }),

  // Organization ID
  orgId: import.meta.env.VITE_ORGANIZATION_ID || "631",
  setOrgId: (id) => set({ orgId: id }),

  // Organization details
  orgDetails: {}, // store full org details including banner/logo
  setOrgDetails: (details) => set({ orgDetails: details }),
}));

export default useStore;
