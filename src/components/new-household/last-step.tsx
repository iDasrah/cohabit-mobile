import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import React from 'react'
import CurrentStep from "@/components/new-household/current-step";
import {ArrowRight, Copy, UserPlus} from "lucide-react-native";
import {colors} from "@/constants/colors";
import * as Clipboard from 'expo-clipboard';

interface NewHouseholdLastStepProps {
    onTerminate: () => void;
    code?: string;
}

export default function NewHouseholdLastStep({onTerminate, code}: NewHouseholdLastStepProps) {
    const copyCodeToClipboard = async () => {
        if (code) {
            await Clipboard.setStringAsync(code);
        }
    }

    return (
        <>
            <CurrentStep currentStep={4} maxStep={4}/>
            <View style={style.header}>
                <View style={style.iconContainer}>
                    <UserPlus size={48} color={colors.secondary["600"]}/>
                </View>
                <Text style={style.title}>Invitez vos colocs</Text>
                <Text style={style.subtitle}>Partagez ce code unique pour que vos colocataires rejoignent votre foyer en un clic.</Text>
            </View>
            <View style={style.codeContainer}>
                <Text style={style.codeTitle}>Code d'invitation</Text>
                <View style={style.code}>
                    <Text style={style.codeText}>{code?.slice(0, 3)}-{code?.slice(3)}</Text>
                </View>
                <TouchableOpacity activeOpacity={.8} style={style.copyCodeButton} onPress={copyCodeToClipboard}>
                    <Copy size={24} color="white"/>
                    <Text style={style.copyCodeButtonText}>Copier le code</Text>
                </TouchableOpacity>
            </View>
            <View style={style.bottomContainer}>
                <TouchableOpacity style={[style.nextButton, {backgroundColor: colors.primary["500"]}]}
                                  activeOpacity={.8}
                                  onPress={onTerminate}>
                    <Text style={style.nextButtonText}>Terminer</Text>
                </TouchableOpacity>
            </View>
        </>
    )
}

const style = StyleSheet.create({
    header: {
        gap: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    iconContainer: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: colors.secondary["100"],
        justifyContent: "center",
        alignItems: "center"
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        color: colors.neutral["900"],
        textAlign: "center"
    },
    codeContainer: {
        marginTop: 20,
        backgroundColor: colors.neutral["50"],
        paddingVertical: 20,
        paddingHorizontal: 24,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
    },
    codeTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: "uppercase",
        color: colors.neutral["700"],
        marginBottom: 8
    },
    code: {
        backgroundColor: colors.neutral["400"],
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: colors.primary["200"],
        padding: 20,
        borderRadius: 8,
        borderStyle: "dashed",
        width: "100%",
        marginBottom: 20
    },
    codeText: {
        fontSize: 34,
        fontWeight: "bold",
        color: colors.primary["500"],
        width: "45%",
        textAlign: "center"
    },
    copyCodeButton: {
        flexDirection: 'row',
        gap: 8,
        backgroundColor: colors.primary["500"],
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        width: "100%"
    },
    copyCodeButtonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16
    },
    bottomContainer: {
        marginTop: 30,
        alignItems: 'center'
    },
    nextButton: {
        width: "100%",
        padding: 20,
        borderRadius: 32,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10
    },
    nextButtonText: {
        color: "white",
        fontWeight: 'bold',
        fontSize: 20,
    },
});
