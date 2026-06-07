import {StyleSheet, View} from 'react-native'
import React, {useState} from 'react'
import JoinHouseholdFirstStep from "@/components/auth/join-household/first-step";
import BackHeader from "@/components/auth/back-header";
import {colors} from "@/constants/colors";
import {useRouter} from "expo-router";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import JoinHouseholdLastStep from "@/components/auth/join-household/last-step";
import {authClient} from "@/lib/auth-client";
import {useCheckInviteCode, useJoinHousehold} from "@/queries/household";

const formSchema = z.object({
    code: z.string().length(6, "Le code doit comporter exactement 6 caractères"),
    name: z.string().min(3, "Le nom doit comporter au moins 3 caractères"),
    email: z.email("Veuillez entrer une adresse email valide"),
    password: z.string().min(8, "Le mot de passe doit comporter au moins 6 caractères")
});

type FormData = z.infer<typeof formSchema>;

export default function JoinHousehold() {
    const router = useRouter();
    const {mutate: joinHousehold} = useJoinHousehold();
    const {mutate: checkInviteCode, data} = useCheckInviteCode();
    const [currentStep, setCurrentStep] = useState(0);
    const {control, handleSubmit, watch} = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            code: '',
            name: '',
            email: '',
            password: ''
        }
    });

    const handleBack = () => {
        if (currentStep === 0) {
            router.back();
        } else {
            setCurrentStep(currentStep - 1);
        }
    }

    const code = watch("code");

    const handleNextFirstStep = () => {
        checkInviteCode({code}, {
            onSuccess: () => setCurrentStep(currentStep + 1)
        });
    }

    const onSubmit = async (data: FormData) => {
        try {
            await authClient.signUp.email({
                email: data.email,
                password: data.password,
                name: data.name,
            });
            joinHousehold({
                code: data.code
            }, {
                onSuccess: () => router.push("/(app)/(tabs)")
            });
        } catch (error) {
            router.back();
        }
    }

    const canNextFirstStep = formSchema.pick({code: true}).safeParse({code}).success;
    const canNextLastStep = formSchema.omit({code: true}).safeParse({
        name: watch("name"),
        email: watch("email"),
        password: watch("password")
    }).success;

    const steps = [
        <JoinHouseholdFirstStep control={control} onNext={handleNextFirstStep}
                                canNext={canNextFirstStep}/>,
        <JoinHouseholdLastStep control={control} onSubmit={handleSubmit(onSubmit)} canNext={canNextLastStep} householdName={data?.householdName || ""}/>
    ]

    return (
        <View style={style.container}>
            <BackHeader onBack={handleBack} text={"Rejoindre un foyer"}/>
            <View style={style.stepContainer}>
                {steps[currentStep]}
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.neutral["500"]
    },
    stepContainer: {
        flex: 1,
        padding: 20,
        justifyContent: "space-between"
    },
});