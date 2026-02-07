import { create } from 'zustand';
import API from '../api';

const useConfigStore = create((set, get) => ({
    config: null,
    loading: false,
    error: null,

    fetchConfig: async () => {
        set({ loading: true });
        try {
            const { data } = await API.get('/config');
            set({ config: data.data, loading: false });
            get().applyConfig(data.data);
        } catch (err) {
            set({ error: err.message, loading: false });
        }
    },

    updateConfig: async (configData) => {
        set({ loading: true });
        try {
            const { data } = await API.put('/config', configData);
            set({ config: data.data, loading: false });
            get().applyConfig(data.data);
            return { success: true };
        } catch (err) {
            set({ error: err.message, loading: false });
            return { success: false, message: err.message };
        }
    },

    applyConfig: (config) => {
        if (!config) return;

        const root = document.documentElement;

        // Apply colors
        if (config.colors) {
            Object.entries(config.colors).forEach(([key, value]) => {
                if (key === '_id') return;
                root.style.setProperty(`--color-${key}`, value);
            });

            // Special handling for primary opacity variants if needed
            // Example: --color-primary-light, etc.
        }

        // Apply fonts
        if (config.fonts) {
            if (config.fonts.heading) {
                root.style.setProperty('--font-heading', config.fonts.heading);
            }
            if (config.fonts.body) {
                root.style.setProperty('--font-body', config.fonts.body);
            }
        }
    }
}));

export default useConfigStore;
