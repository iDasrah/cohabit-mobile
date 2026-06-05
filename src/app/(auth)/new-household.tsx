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

const formSchema = z.object({
    householdTitle: z.string().min(3, "Le nom du foyer doit comporter au moins 3 caractères")
});

type FormData = z.infer<typeof formSchema>;

export default function NewHousehold() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedMode, setSelectedMode] = useState<HouseholdMode>(HouseholdMode.TRUST);

    const {control, handleSubmit} = useForm<FormData>({
        resolver: zodResolver(formSchema)
    });

    const steps = [
        <NewHouseholdFirstStep control={control} onNext={() => setCurrentStep(1)}/>,
        <NewHouseholdSecondStep selectedMode={selectedMode} onSelectMode={setSelectedMode}
                                onNext={() => setCurrentStep(2)}/>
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