import {StyleSheet, View} from 'react-native'
import React, {useState} from 'react'
import {colors} from "@/constants/colors";
import NewHouseholdFirstStep from "@/components/auth/new-household/first-step";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useRouter} from "expo-router";
import NewHouseholdSecondStep from "@/components/auth/new-household/second-step";
import {HouseholdMode} from "@/types/household";
import NewHouseholdThirdStep from "@/components/auth/new-household/third-step";
import NewHouseholdLastStep from "@/components/auth/new-household/last-step";
import {authClient} from "@/lib/auth-client";
import {useCreateHousehold} from "@/queries/household";
import BackHeader from "@/components/auth/back-header";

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
    const {mutate: createHousehold, data: newHousehold} = useCreateHousehold();

    const {control, handleSubmit, watch} = useForm<FormData>({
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

    const canNextFirstStep = formSchema.pick({householdTitle: true}).safeParse({householdTitle: watch("householdTitle")}).success;
    const canNextThirdStep = formSchema.omit({householdTitle: true}).safeParse({
        name: watch("name"),
        email: watch("email"),
        password: watch("password")
    }).success;

    const steps = [
        <NewHouseholdFirstStep control={control} onNext={() => setCurrentStep(1)}
                               canNext={canNextFirstStep}/>,
        <NewHouseholdSecondStep selectedMode={selectedMode} onSelectMode={setSelectedMode}
                                onNext={() => setCurrentStep(2)}/>,
        <NewHouseholdThirdStep control={control} onSubmit={handleSubmit(onSubmit)} canNext={canNextThirdStep}/>,
        <NewHouseholdLastStep code={newHousehold?.inviteCode} onTerminate={() => router.push('/(app)/(tabs)')}/>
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
            <BackHeader onBack={handleBack} text={"Création d'un foyer"}/>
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
    }
});