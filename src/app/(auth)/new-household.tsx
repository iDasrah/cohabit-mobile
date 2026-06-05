import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";
import {ArrowLeft} from "lucide-react-native";
import NewHouseholdFirstStep from "@/components/new-household/first-step";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";

const formSchema = z.object({
    householdTitle: z.string().min(3, "Le nom du foyer doit comporter au moins 3 caractères")
});

type FormData = z.infer<typeof formSchema>;

export default function NewHousehold() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = React.useState(0);
    const { control, handleSubmit } = useForm<FormData>({
        resolver: zodResolver(formSchema)
    });

    const steps = [
        <NewHouseholdFirstStep control={control} onNext={() => setCurrentStep(1)} />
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
                    <ArrowLeft size={24} color={colors.primary.base} />
                </TouchableOpacity>
                <Text style={style.headerText}>Création d'un foyer</Text>
            </View>
            <View style={style.stepContainer}>
                {steps[currentStep]}
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 20
    },
    headerText: {
        fontSize: 20,
        color: colors.primary.base,
        fontWeight: 'bold',
        flex: 1,
        textAlign: "center"
    },
    stepContainer: {
        flex: 1,
        padding: 20
    }
});