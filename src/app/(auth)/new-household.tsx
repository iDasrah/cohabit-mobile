import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import React, {useState} from 'react'
import {colors} from "@/constants/colors";
import {ArrowLeft} from "lucide-react-native";
import NewHouseholdFirstStep from "@/components/new-household/first-step";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useRouter} from "expo-router";
import NewHouseholdSecondStep from "@/components/new-household/second-step";
import {HouseholdMode} from "@/types/household";
import NewHouseholdThirdStep from "@/components/new-household/third-step";
import NewHouseholdLastStep from "@/components/new-household/last-step";
import {authClient} from "@/lib/auth-client";
import {useCreateHousehold} from "@/queries/household";

const formSchema = z.object({
    householdTitle: z.string().min(3, "Le nom du foyer doit comporter au moins 3 caractères"),
    name: z.string().min(3, "Le nom doit comporter au moins 3 caractères"),
    email: z.email("Veuillez entrer une adresse email valide"),
    password: z.string().min(8, "Le mot de passe doit comporter au moins 6 caractères")
});

type FormData = z.infer<typeof formSchema>;

export default function NewHousehold() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedMode, setSelectedMode] = useState<HouseholdMode>(HouseholdMode.TRUST);
    const { mutate: createHousehold, data: newHousehold } = useCreateHousehold();

    const {control, handleSubmit, formState} = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            householdTitle: '',
            name: '',
            email: '',
            password: ''
        }
    });

    const onSubmit = async (data: FormData) => {
        try {
            await authClient.signUp.email({
                email: data.email,
                password: data.password,
                name: data.name,
            });
            createHousehold({
                household: {
                    name: data.householdTitle,
                    mode: selectedMode
                },
            }, {
                onSuccess: () => setCurrentStep(3)
            });
        } catch (error) {
            router.back();
        }
    }

    const steps = [
        <NewHouseholdFirstStep control={control} onNext={() => setCurrentStep(1)} canNext={formState.dirtyFields.householdTitle ?? false}/>,
        <NewHouseholdSecondStep selectedMode={selectedMode} onSelectMode={setSelectedMode}
                                onNext={() => setCurrentStep(2)}/>,
        <NewHouseholdThirdStep control={control} onSubmit={handleSubmit(onSubmit)} />,
        <NewHouseholdLastStep code={newHousehold?.inviteCode} onTerminate={() => router.push('/(app)/(tabs)')} />
    ];

    const handleBack = () => {
        if (currentStep === 0) {
            router.back();
        } else {
            setCurrentStep(currentStep - 1);
        }
    }

    return (
        <View style={style.container}>
            <View style={style.header}>
                <TouchableOpacity onPress={handleBack} activeOpacity={.8}>
                    <ArrowLeft size={24} color={colors.primary["800"]}/>
                </TouchableOpacity>
                <Text style={style.headerText}>Création d'un foyer</Text>
            </View>
            <ScrollView style={style.stepContainer}>
                {steps[currentStep]}
            </ScrollView>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.neutral["500"]
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 20
    },
    headerText: {
        fontSize: 20,
        color: colors.primary["800"],
        fontWeight: 'bold',
        flex: 1,
        textAlign: "center"
    },
    stepContainer: {
        flex: 1,
        padding: 20
    }
});