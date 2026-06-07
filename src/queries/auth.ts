import {useMutation} from "@tanstack/react-query";
import {authClient} from "@/lib/auth-client";
import {useToastStore} from "@/stores/toast";

export function useSignUp() {
    return useMutation({
        mutationFn: async ({email, password, name}: {
            email: string,
            password: string,
            name: string
        }) => authClient.signUp.email({
            email,
            password,
            name,
        }),
        onError: (error) => useToastStore.getState().showToast(error.message, "error"),
    });
}