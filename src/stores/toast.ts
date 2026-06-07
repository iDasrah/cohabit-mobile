import {create} from "zustand";

export type ToastVariant = "success" | "error";

type ToastStoreState = {
    message: string | null;
    variant: ToastVariant;
    isVisible: boolean;
}

type ToastStoreActions = {
    showToast: (message: string, variant?: ToastVariant) => void;
    hideToast: () => void;
}

type ToastStore = ToastStoreState & ToastStoreActions;

export const useToastStore = create<ToastStore>((set) => ({
    message: null,
    variant: "success",
    isVisible: false,

    showToast: (message, variant = "success") => {
        set({
            message,
            variant,
            isVisible: true
        });

        setTimeout(() => set({
            message: null,
            isVisible: false
        }), 3000);
    },

    hideToast: () => set({
        message: null,
        isVisible: false
    })
}));