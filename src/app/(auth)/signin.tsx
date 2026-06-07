import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native'
import {useState} from 'react'
import {colors} from "@/constants/colors";
import BackHeader from "@/components/auth/back-header";
import {useRouter} from "expo-router";
import StepHeader from "@/components/auth/step-header";
import {Controller, useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {Eye, EyeOff, Lock, Mail} from "lucide-react-native";
import NextButton from "@/components/auth/next-button";
import {useSignIn} from "@/queries/auth";

const formSchema = z.object({
    email: z.email("Veuillez entrer une adresse email valide"),
    password: z.string().min(8, "Le mot de passe doit comporter au moins 8 caractères")
});

type FormData = z.infer<typeof formSchema>;

export default function SignIn() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const {mutateAsync: signIn} = useSignIn();

    const {control, handleSubmit, watch} = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    const canNext = formSchema.safeParse(watch()).success;

    const handleBack = () => {
        router.back();
    }

    const onSubmit = async (data: FormData) => {
        try {
            await signIn(data, {
                onSuccess: () => router.replace("/(app)/(tabs)")
            });
        } catch (error) {}
    }

    return (
        <View style={style.container}>
            <BackHeader onBack={handleBack} text="Se connecter"/>
            <View style={style.contentContainer}>
                <View>
                    <StepHeader title="De retour à la maison ?" subtitle="Heureux de te revoir ! Connecte-toi pour retrouver ton foyer et tes colocs."/>
                    <View style={style.formContainer}>
                        <View>
                            <Text style={style.inputTitle}>Adresse e-mail</Text>
                            <Controller control={control} rules={{required: true}} render={({field}) => (
                                <View style={style.inputContainer}>
                                    <Mail size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                    <TextInput textContentType="emailAddress" style={style.input} placeholder="john.doe@cohabit.com"
                                               onChangeText={field.onChange}/>
                                </View>
                            )} name="email"/>
                        </View>
                        <View>
                            <Text style={style.inputTitle}>Mot de passe</Text>
                            <Controller control={control} rules={{required: true}} render={({field}) => (
                                <View style={style.inputContainer}>
                                    <Lock size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                    <TextInput secureTextEntry={!showPassword} textContentType="newPassword" style={style.input}
                                               placeholder="Mot de passe" onChangeText={field.onChange}/>
                                    <TouchableOpacity activeOpacity={.8} onPress={() => setShowPassword(!showPassword)}>
                                        {showPassword ? (
                                            <EyeOff size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                        ) : (
                                            <Eye size={20} color={colors.neutral["600"]} style={style.inputIcon}/>
                                        )}
                                    </TouchableOpacity>
                                </View>
                            )} name="password"/>
                            <TouchableOpacity activeOpacity={.5}>
                                <Text style={style.forgottenPasswordText}>Mot de passe oublié</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <NextButton onPress={handleSubmit(onSubmit)} text="Se connecter" canPress={canNext} />
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.neutral["500"],
    },
    contentContainer: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between'
    },
    formContainer: {
        backgroundColor: colors.neutral["50"],
        padding: 25,
        borderRadius: 16,
        gap: 20
    },
    inputTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: "uppercase"
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.neutral["400"],
        paddingVertical: 18,
        paddingHorizontal: 12,
        borderRadius: 8,
        fontSize: 16,
        borderWidth: 1,
        borderColor: colors.neutral["600"],
    },
    inputIcon: {
        marginRight: 8
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
    forgottenPasswordText: {
        marginTop: 10,
        color: colors.neutral["800"],
    }
})