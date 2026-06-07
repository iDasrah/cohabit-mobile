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

export function useSignIn() {
    return useMutation({
        mutationFn: async ({email, password}: {
            email: string,
            password: string,
        }) => {
            const {data, error} = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                if (error.status === 401) {
                    throw new Error("Email ou mot de passe incorrect");
                }

                throw new Error(error.message || "Une erreur est survenue lors de la connexion");
            }

            return data;
        },
        onError: (error) => useToastStore.getState().showToast(error.message, "error"),
    });
}