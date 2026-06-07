import React from 'react'
import {useToastStore} from "@/stores/toast";
import Toast from "@/components/toast/toast";

export default function ToastManager() {
    const { message, variant, isVisible } = useToastStore();

    if (!isVisible || !message) return null;

    return <Toast message={message} variant={variant} />;
}
