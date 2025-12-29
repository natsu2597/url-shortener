import { create } from "zustand";


export const useAuthStore = create((set) => ({
    token : localStorage.getItem("JWT_TOKEN") || null,
    isAuthenticated : !!localStorage.getItem("JWT_TOKEN"),

    login : (token) => {
        localStorage.setItem("JWT_TOKEN", token)
        set({ token , isAuthenticated : true });
    },

    logout : () => {
        localStorage.removeItem("JWT_TOKEN");
        set({ token : null , isAuthenticated : false });
    }
}))