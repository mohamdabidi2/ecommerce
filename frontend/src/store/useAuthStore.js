import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            authModal: { isOpen: false, view: 'login' }, // 'login' or 'register'
            setUser: (user, token) => {
                set({ user, token, authModal: { isOpen: false, view: 'login' } });
            },
            logout: () => {
                set({ user: null, token: null });
            },
            setAuthModal: (isOpen, view = 'login') => set({ authModal: { isOpen, view } }),
            isAdmin: () => get().user?.role === 'admin'
        }),
        {
            name: 'auth-storage',
        }
    )
);

export default useAuthStore;
